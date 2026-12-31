/** Prepare the reviewed December editorial batch; does not publish or send mail. */
import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import path from 'node:path';
import assert from 'node:assert/strict';
import tags from '../assets/forum-tags.js';

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const directory=path.join(root,'forum-service/content/2026-12');
const sources=JSON.parse(await readFile(path.join(directory,'sources.json'),'utf8'));
const domains=['helpdesk','crm','hrms'];
const names={helpdesk:'Helpdesk',crm:'CRM',hrms:'HRMS'};
const sets={};
for (const domain of domains) {
  sets[domain]=[];
  for (const part of [1,2]) sets[domain].push(...JSON.parse(await readFile(path.join(directory,`${domain}-${part}.json`),'utf8')));
  assert.equal(sets[domain].length,60);
}
let state=20261231;
const random=maximum=>{state=(Math.imul(state,1664525)+1013904223)>>>0;return state%maximum;};
const payload=[];
for (let day=2;day<=31;day++) {
  const date=`2026-12-${String(day).padStart(2,'0')}`;
  const minutes=new Set();
  while (minutes.size<6) minutes.add(9*60+random(day===31?220:540));
  const slots=[...minutes].sort((a,b)=>a-b);
  for (let subject=0;subject<3;subject++) for (let entry=0;entry<2;entry++) {
    const domain=domains[subject];
    const index=(day-2)*2+entry;
    const [subcategory,title,question,answer,key]=sets[domain][index];
    const source=sources[key];
    assert(source && source.published<=date);
    const created=Date.parse(date+'T00:00:00+05:30')/1000+slots[subject*2+entry]*60+random(60);
    const replied=created+240+random(1800);
    const context=`${names[domain]} · ${subcategory}`;
    const assigned=tags.classify({title,context});
    assert(assigned.length>=2 && assigned.length<=4);
    assert(assigned.some(tag=>tag.name===names[domain]));
    assert(replied<Date.now()/1000,'A publication timestamp must not be in the future');
    assert(!/\b(?:ai.generated|auto.generated)\b/i.test(answer));
    payload.push({id:`editorial-dec2026-${domain}-${String(index+1).padStart(2,'0')}`,
      domain: names[domain],date,title,question,context,
      answer:answer+'\n\nRelated blog: '+source.title+'\n'+source.url,
      source:source.documentation,blog:source.url,tags:assigned,created,replied});
  }
}
assert.equal(payload.length,180);
assert.equal(new Set(payload.map(row=>row.title.toLowerCase())).size,180);
assert.equal(new Set(payload.map(row=>row.id)).size,180);
for (let day=2;day<=31;day++) assert.equal(payload.filter(row=>row.date===`2026-12-${String(day).padStart(2,'0')}`).length,6);
const encoded=JSON.stringify(payload);
assert(!encoded.includes('$december_content$'));
const sql=`-- Reviewed original Helpdesk, CRM and HRMS Q&As for 2–31 December 2026.
-- Six per day. Idempotent inserts; existing discussions and notification queues are preserved.
do $publish_december$
declare item jsonb;
begin
  for item in select value from jsonb_array_elements($december_content$${encoded}$december_content$::jsonb)
  loop
    if exists(select 1 from public.topics where id=item->>'id' and title<>item->>'title') then
      raise exception 'Editorial topic identifier collision';
    end if;
    insert into public.people(id,site,email,name,phone)
    values(item->>'id'||'-person','sajjal',item->>'id'||'@example.invalid','Editorial question','')
    on conflict(id) do nothing;
    insert into public.topics(id,site,person,title,context,state,created)
    values(item->>'id','sajjal',item->>'id'||'-person',item->>'title',item->>'context','Answered',(item->>'created')::double precision)
    on conflict(id) do nothing;
    insert into public.posts(id,topic,parent,person,display,body,kind,created,request_key)
    values(item->>'id'||'-question',item->>'id',null,item->>'id'||'-person','Question author',item->>'question','community',(item->>'created')::double precision,item->>'id'||'-question')
    on conflict(id) do nothing;
    insert into public.posts(id,topic,parent,display,body,kind,source,created,request_key)
    values(item->>'id'||'-answer',item->>'id',item->>'id'||'-question','Sajjal Bajaj',item->>'answer','owner',item->>'source',(item->>'replied')::double precision,item->>'id'||'-answer')
    on conflict(id) do nothing;
  end loop;
  if (select count(*) from public.topics where site='sajjal' and id like 'editorial-dec2026-%')<>180
    or (select count(*) from public.posts where topic like 'editorial-dec2026-%')<>360 then
    raise exception 'December content count mismatch';
  end if;
end $publish_december$;
`;
await mkdir(path.join(root,'supabase/content'),{recursive:true});
await writeFile(path.join(directory,'publication.json'),JSON.stringify(payload,null,2)+'\n');
await writeFile(path.join(root,'supabase/content/discussions_december_2026.sql'),sql);
console.log('Prepared 180 distinct Q&As, six per day, with 60 each for Helpdesk, CRM and HRMS.');
