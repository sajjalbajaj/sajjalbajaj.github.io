import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import vm from 'node:vm';

const source = await readFile(new URL('../assets/forum.js', import.meta.url), 'utf8');
const guide = 'https://www.sajjalbajaj.in/blog/2026/09/08/odoo-whatsapp/';
const title = 'WhatsApp in Odoo: Questions & answers + setup';
const context = new URLSearchParams({guide, title}).toString();

// Run the actual client through startup and composing, with no external API calls.
async function openForum(suffix, draft) {
  const elements = new Map();
  const element = selector => {
    if (!elements.has(selector)) elements.set(selector, {
      value:'', textContent:'', dataset:{}, listeners:{},
      addEventListener(name, callback) { this.listeners[name] = callback; },
      showModal() { this.open = true; }
    });
    return elements.get(selector);
  };
  const root = element('.forum-app');
  root.dataset = {site:'sajjal', api:'https://forum.example.invalid', indexUrl:'/forum/'};
  root.querySelector = element;
  const location = new URL('https://www.sajjalbajaj.in/forum/' + suffix);
  const requests = [];
  const storage = {getItem:() => null, setItem:() => {}};
  const sandbox = {
    URL, URLSearchParams, Intl, Date, FormData, crypto:{randomUUID:() => 'test-request'},
    location, sessionStorage:storage,
    localStorage:{...storage, getItem:key => key==='forum-sajjal-draft' && draft ? JSON.stringify(draft) : null},
    document:{querySelector:selector => selector==='.forum-app' ? root : element(selector),
      getElementById:id => id==='forum-page-index' ? {textContent:'{}'} : null},
    window:{addEventListener:() => {}},
    history:{replaceState:(_,__,url) => { location.href = new URL(url,location).href; }},
    fetch:async (url, options) => {
      requests.push({url, options});
      return {ok:true,status:200,json:async () => url.endsWith('/config')
        ? {email_ready:true,posting_ready:true} : {topics:[]}};
    }
  };
  vm.runInNewContext(source, sandbox);
  await new Promise(resolve => setImmediate(resolve));
  assert.equal(element('#f-message').textContent, '');
  assert.equal(location.hash, '', 'list navigation has normalised the URL before composing');
  const button = {id:'f-ask',dataset:{},hasAttribute:() => false};
  await root.listeners.click({target:{closest:() => button}});
  assert.equal(element('#f-compose').open, true);
  assert.equal(element('#f-message').textContent, '');
  assert(requests.every(request => !request.options.method), 'composing must not publish anything');
  return {element, location};
}

test('guide fragments survive startup URL normalisation and decode the title', async () => {
  const {element} = await openForum('#' + context);
  assert.equal(element('#f-title').value, 'Question about ' + title);
  assert.equal(element('#f-context').value, guide);
});

test('previously shared query links still prefill the question', async () => {
  const {element} = await openForum('?' + context);
  assert.equal(element('#f-title').value, 'Question about ' + title);
  assert.equal(element('#f-context').value, guide);
});

test('saved drafts take precedence over incoming guide context', async () => {
  const {element} = await openForum('#' + context, {title:'My saved question',context:'Odoo 19 Enterprise',body:'My work in progress'});
  assert.equal(element('#f-title').value, 'My saved question');
  assert.equal(element('#f-context').value, 'Odoo 19 Enterprise');
  assert.equal(element('#f-body').value, 'My work in progress');
});

test('ordinary forum entry leaves a blank question and both client copies match', async () => {
  const {element} = await openForum('');
  assert.equal(element('#f-title').value, '');
  assert.equal(element('#f-context').value, '');
  assert.equal(source, await readFile(new URL('../forum-service/web/forum.js', import.meta.url),'utf8'));
});
