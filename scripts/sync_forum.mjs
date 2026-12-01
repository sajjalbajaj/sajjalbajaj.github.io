/** Build public, crawlable Jekyll pages from the existing read-only forum API. */
import {readFile, writeFile, mkdir, rm} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import path from 'node:path';
import tags from '../assets/forum-tags.js';

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const origin = 'https://www.sajjalbajaj.in';
const api = 'https://gyhwaesybhbwqmcylzxz.supabase.co/functions/v1/forum/api/sajjal';
const json = value => JSON.stringify(value).replace(/</g, '\\u003c').replace(/>/g, '\\u003e').replace(/&/g, '\\u0026');
const iso = seconds => new Date(seconds * 1000).toISOString();
const frontmatter = values => '---\n' + Object.entries(values).map(([key,value]) => `${key}: ${json(value)}`).join('\n') + '\n---\n';

async function get(url) {
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const response = await fetch(url, {signal:AbortSignal.timeout(30000)});
      if (!response.ok) throw Error(`Forum read failed: ${response.status}`);
      return await response.json();
    } catch (error) { if (attempt === 2) throw error; }
  }
}

export async function syncForum(fixture, root = projectRoot) {
  const result = fixture || await get(`${api}/topics`);
  if (!Array.isArray(result.topics)) throw Error('Invalid public topic list');
  // Keep stable URLs after title changes. This public index contains no identities.
  let previous = {};
  try { previous = JSON.parse(await readFile(path.join(root,'_data/forum_index.json'),'utf8')); } catch (error) { if (error.code !== 'ENOENT') throw error; }
  const records = [];
  let next = 0;
  async function readTopics() {
    while (next < result.topics.length) {
      const summary = result.topics[next++];
      if (!/^[\w-]+$/.test(summary.id)) throw Error('Invalid topic identifier');
      const detail = fixture ? fixture.details[summary.id] : await get(`${api}/topics/${encodeURIComponent(summary.id)}`);
      if (detail.topic?.id !== summary.id || !Array.isArray(detail.posts)) throw Error('Invalid topic detail');
      const {id,title,context,state,accepted,created} = detail.topic;
      const posts = detail.posts.filter(post => !post.hidden).map(post => ({id:post.id,parent:post.parent,display:post.display,
        body:post.body,kind:post.kind,source:post.source,created:post.created,
        created_iso:iso(post.created),
        created_display:new Intl.DateTimeFormat('en-IN',{dateStyle:'medium',timeStyle:'long',timeZone:'Asia/Kolkata'}).format(new Date(post.created*1000)),
        files:(post.files || []).map(file => ({id:file.id,name:file.name,mime:file.mime}))}));
      const question = posts.find(post => !post.parent);
      if (!question) throw Error('A public topic must have a visible root question');
      const url = previous[id]?.url || `/forum/questions/${id}/`;
      const classification = tags.classify({title,context});
      const answers = posts.filter(post => post.parent && (post.display !== question.display || ['owner','guide'].includes(post.kind)));
      const publicAuthor = display => display && !/^(Question author|Guest|Anonymous)$/i.test(display.trim())
        ? {'@type':'Person',name:display} : null;
      const entity = {'@type':'Question','@id':origin + url + '#question',name:title,
        text:question.body,dateCreated:iso(question.created),answerCount:answers.length,
        keywords:classification.map(tag => tag.name).join(', ')};
      if (publicAuthor(question.display)) entity.author = publicAuthor(question.display);
      const schemaAnswer = post => ({'@type':'Answer',text:post.body,dateCreated:iso(post.created),
        url:origin + url + '#post-' + post.id,
        ...(publicAuthor(post.display) ? {author:publicAuthor(post.display)} : {})});
      const approved = answers.find(post => post.id === accepted);
      if (approved) entity.acceptedAnswer = schemaAnswer(approved);
      const suggested = answers.filter(post => post.id !== accepted);
      if (suggested.length) entity.suggestedAnswer = suggested.map(schemaAnswer);
      records.push({id,title,context,state,accepted,created,url,tags:classification,posts,
        created_iso:iso(created),
        description:question.body.replace(/\s+/g,' ').slice(0,155),
        modified:iso(Math.max(created,...posts.map(post => post.created))),
        schema:answers.length ? entity : null});
    }
  }
  await Promise.all(Array.from({length:4},readTopics));
  records.sort((a,b) => b.created - a.created || a.id.localeCompare(b.id));
  // All reads and validation finish before replacing generated pages. Never publish a partial snapshot.
  for (const directory of ['forum/questions','forum/tags']) {
    await rm(path.join(root,directory), {recursive:true,force:true});
    await mkdir(path.join(root,directory), {recursive:true});
  }
  await mkdir(path.join(root,'_data'), {recursive:true});
  const index = {};
  const groups = new Map();
  for (const record of records) {
    index[record.id] = {url:record.url,tags:record.tags};
    const directory = path.join(root,record.url);
    await mkdir(directory, {recursive:true});
    await writeFile(path.join(directory,'index.html'),frontmatter({layout:'forum-question',title:record.title,
      description:record.description,permalink:record.url,forum_id:record.id,tags:record.tags.map(tag => tag.name),
      // Only answered discussions qualify. Never invent a public identity or acceptance.
      schema_type:record.schema ? 'QAPage' : 'WebPage',date:record.created_iso,
      last_modified_at:record.modified,qa_entity:record.schema}));
    for (const tag of record.tags) {
      if (!groups.has(tag.slug)) groups.set(tag.slug, {name:tag.name,slug:tag.slug,topics:[]});
      groups.get(tag.slug).topics.push(record.id);
    }
  }
  const tagGroups = [...groups.values()].sort((a,b) => a.name.localeCompare(b.name));
  for (const group of tagGroups) {
    const directory = path.join(root,'forum/tags',group.slug);
    await mkdir(directory, {recursive:true});
    await writeFile(path.join(directory,'index.html'),frontmatter({layout:'forum-tag',title:`${group.name} questions and answers`,
      description:`Explore ${group.name} questions, practical answers and related ERP discussions with Sajjal Bajaj.`,
      permalink:`/forum/tags/${group.slug}/`,forum_tag:group.slug,schema_type:'CollectionPage'}));
  }
  await writeFile(path.join(root,'_data/forum.json'),json(records));
  await writeFile(path.join(root,'_data/forum_index.json'),json(index));
  await writeFile(path.join(root,'_data/forum_tags.json'),json(tagGroups));
  console.log(`Prepared ${records.length} public question pages and ${tagGroups.length} tag pages.`);
  return records;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const fixturePath = process.argv[2];
  await syncForum(fixturePath ? JSON.parse(await readFile(fixturePath,'utf8')) : undefined);
}
