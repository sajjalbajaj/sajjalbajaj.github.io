import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtemp,readFile,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import path from 'node:path';
import tags from '../assets/forum-tags.js';
import {syncForum} from './sync_forum.mjs';

test('tags cover known workflows without matching partial words', () => {
  assert.deepEqual(tags.classify({title:'Why is stock unavailable?',context:'Inventory'}).slice(0,2).map(t=>t.name), ['Odoo','Inventory']);
  assert(tags.classify({title:'How do I set an SLA?',context:'Helpdesk'}).some(t=>t.slug==='sla'));
  assert(!tags.classify({title:'Mail formatting',context:''}).some(t=>t.slug==='automation'));
  for (const input of [{title:''},{title:'Approvals for API migration',context:'Purchasing'}]) {
    const result=tags.classify(input);
    assert(result.length>=2 && result.length<=4);
    assert.equal(new Set(result.map(t=>t.slug)).size,result.length);
  }
});

test('public pages preserve URLs, escape scripts, and omit private or hidden fields', async () => {
  const directory=await mkdtemp(path.join(tmpdir(),'forum-seo-'));
  const question={id:'q',parent:null,display:'Question author',body:'<script>alert(1)</script>',created:1000,email:'private@example.invalid'};
  const answer={id:'a',parent:'q',display:'Sajjal Bajaj',body:'Check the stock location.',created:1060,kind:'owner'};
  const fixture={topics:[{id:'test-id'}],details:{'test-id':{topic:{id:'test-id',title:'Stock question',context:'Inventory',created:1000,state:'Answered',accepted:null,person:'private-identity'},posts:[question,answer,{...answer,id:'hidden',hidden:true}]}}};
  try {
    const [first]=await syncForum(fixture,directory);
    const page=await readFile(path.join(directory,first.url,'index.html'),'utf8');
    assert(page.includes('schema_type: "QAPage"'));
    assert(page.includes('date: "1970-01-01T00:16:40.000Z"'));
    assert(!page.includes('Question author'));
    assert(!first.schema.author);
    assert.equal(first.schema.answerCount,1);
    assert(!first.schema.acceptedAnswer);
    assert.equal(first.schema.suggestedAnswer[0].author.name,'Sajjal Bajaj');
    const data=await readFile(path.join(directory,'_data/forum.json'),'utf8');
    assert(!data.includes('private@example.invalid') && !data.includes('private-identity'));
    assert(!data.includes('<script>') && !data.includes('"hidden"'));
    fixture.details['test-id'].topic.title='A renamed stock question';
    fixture.details['test-id'].topic.accepted='a';
    const [updated]=await syncForum(fixture,directory);
    assert.equal(updated.url,first.url);
    assert.equal(updated.accepted,'a');
    assert.equal(updated.posts.filter(post=>post.parent).length,1);
    assert(updated.schema.acceptedAnswer);
    assert(!updated.schema.suggestedAnswer);
    fixture.details['test-id'].posts=[question];
    const [unanswered]=await syncForum(fixture,directory);
    const unansweredPage=await readFile(path.join(directory,unanswered.url,'index.html'),'utf8');
    assert(unansweredPage.includes('schema_type: "WebPage"'));
    assert(!unansweredPage.includes('QAPage'));
    await syncForum({topics:[],details:{}},directory);
    await assert.rejects(readFile(path.join(directory,first.url,'index.html')));
  } finally { await rm(directory,{recursive:true,force:true}); }
});
