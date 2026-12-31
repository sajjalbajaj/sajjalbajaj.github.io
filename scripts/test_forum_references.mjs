import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import vm from 'node:vm';
import tags from '../assets/forum-tags.js';

test('reference URLs become links while message markup remains plain text', async () => {
  const source=await readFile(new URL('../assets/forum.js',import.meta.url),'utf8');
  const start=source.indexOf('  function renderPostBody(');
  const end=source.indexOf('  function jump(',start);
  assert(start>=0 && end>start);
  const sandbox={document:{createTextNode:text=>({type:'text',textContent:text}),
    createElement:tag=>({type:tag})},location:{origin:'https://www.sajjalbajaj.in'}};
  vm.runInNewContext(source.slice(start,end),sandbox);
  const nodes=[];
  const target={set textContent(value){nodes.length=0;},append(node){nodes.push(node);}};
  const blog='https://www.sajjalbajaj.in/blog/2026/09/04/odoo-helpdesk/';
  const docs='https://www.odoo.com/documentation/19.0/applications/services/helpdesk.html';
  const unsafe='<img src=x onerror=alert(1)> javascript:alert(2)';
  sandbox.renderPostBody(target,unsafe+'\n'+blog+'\n'+docs);
  const links=nodes.filter(node=>node.type==='a');
  assert.equal(links.length,2);
  assert.equal(links[0].href,blog);
  assert.equal(links[1].href,docs);
  assert.equal(links[1].target,'_blank');
  assert(nodes.some(node=>node.type==='text' && node.textContent.includes(unsafe)));
  assert(nodes.every(node=>node.type==='text' || node.type==='a'));
});

test('HRMS remains a primary tag when several specialist tags also match', () => {
  const assigned=tags.classify({context:'HRMS · Reporting · Automation · Access Rights',
    title:'How should reporting, automation and access rights be reviewed?'});
  assert(assigned.some(tag=>tag.slug==='hrms'));
  assert(assigned.length<=4);
});

test('December has six distinct answered questions per day with relevant verified references', async () => {
  const base=new URL('../forum-service/content/2026-12/',import.meta.url);
  const records=JSON.parse(await readFile(new URL('publication.json',base),'utf8'));
  const sources=Object.values(JSON.parse(await readFile(new URL('sources.json',base),'utf8')));
  assert.equal(records.length,180);
  assert.equal(new Set(records.map(row=>row.title)).size,180);
  for(let day=2;day<=31;day++){
    const dated=records.filter(row=>row.date===`2026-12-${String(day).padStart(2,'0')}`);
    assert.equal(dated.length,6);
    for(const domain of ['Helpdesk','CRM','HRMS']) assert.equal(dated.filter(row=>row.domain===domain).length,2);
  }
  for(const record of records){
    assert(record.replied>record.created);
    assert(record.tags.length>=2 && record.tags.length<=4);
    assert(record.tags.some(tag=>tag.name===record.domain));
    assert(sources.some(source=>source.url===record.blog && source.documentation===record.source));
    assert(record.answer.includes(record.blog));
    assert(!/\b(?:ai.generated|auto.generated)\b/i.test(record.answer));
  }
});
