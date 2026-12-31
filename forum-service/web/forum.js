/* Plain JavaScript forum client shared by both owner sites. */
(() => {
  'use strict';
  const root = document.querySelector('.forum-app');
  if (!root) return;
  const site = root.dataset.site;
  const apiBase = root.dataset.api === 'same-origin' ? '' : root.dataset.api;
  const apiReady = root.dataset.api === 'same-origin' || Boolean(apiBase);
  const storageKey = `forum-${site}`;
  const indexUrl = root.dataset.indexUrl || location.pathname;
  let pageIndex = {};
  try { pageIndex = JSON.parse(document.getElementById('forum-page-index')?.textContent || '{}') || {}; } catch (_) { /* Use live links when the snapshot is unavailable. */ }
  const knownTags = new Set(Object.values(pageIndex).flatMap(item => item.tags.map(tag => tag.slug)));
  const classify = topic => globalThis.ForumTags?.classify(topic, site) || [];
  const hideStatic = () => { const fallback = document.getElementById('f-static'); if (fallback) fallback.remove(); };

  let token = sessionStorage.getItem(storageKey) || '';
  let adminKey = '';
  function verified() {
    try { return Boolean(JSON.parse(atob(token.split('.')[0].replace(/-/g,'+').replace(/_/g,'/'))).person); }
    catch (_) { return false; }
  }
  let current = null;
  let topics = [];
  let topicsLoaded = false;
  const pageSize = 10;
  let page = 1;
  let attachedFiles = [];
  let requestKey = '';
  let parentId = '';
  let parentName = '';
  let composingReply = false;
  const ownerName = site === 'sajjal' ? 'Sajjal Bajaj' : 'Ankush Kaura';
  const escape = value => String(value ?? '').replace(/[&<>"']/g, character => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[character]));
  const date = value => new Intl.DateTimeFormat('en-IN', {dateStyle:'medium',timeStyle:'long',timeZone:'Asia/Kolkata'}).format(new Date(value * 1000));
  const query = new URLSearchParams(location.search);
  // Guide context belongs in the fragment so every article links to the same
  // crawlable forum page. Capture it before list navigation clears the hash.
  // Previously shared query-string links continue to work.
  const guideContext = new URLSearchParams(location.hash.slice(1));
  root.innerHTML = `
    <div class="f-heading"><div><p class="f-muted">${escape(ownerName)} · Community</p><h1>${escape(root.dataset.topicTitle || (site === 'sajjal' ? 'Odoo, discussed together.' : 'Build, ask, figure it out.'))}</h1><p class="f-muted">${site === 'sajjal' ? 'Questions from real implementations. Practical answers from guides and the community.' : 'Discuss a guide, share an issue, and work through it with Ankush and the community.'}</p></div><button class="f-primary" id="f-ask">Ask a question</button></div>
    <div id="f-message" class="f-notice" role="status" aria-live="polite"></div>
    <div class="f-toolbar"><input id="f-search" type="search" placeholder="Search discussions" aria-label="Search discussions"><select id="f-filter" aria-label="Discussion status"><option value="all">All discussions</option><option>Open</option><option>Answered</option><option>Resolved</option><option value="unanswered">Unanswered</option></select><select id="f-tag-filter" aria-label="Filter by tag"><option value="">All tags</option>${(globalThis.ForumTags?.tags || []).map(tag => `<option value="${escape(tag.slug)}">${escape(tag.name)}</option>`).join('')}</select><button id="f-signin">Verify email / sign in</button></div>
    <div class="f-layout"><section id="f-content" aria-label="Discussions"></section><aside class="f-aside"><h3>A useful question gets further</h3><p>${site === 'sajjal' ? 'Include your Odoo version, edition, hosting, and the app involved. Tell us what you tried.' : 'Include the tool, version, guide step, and what you expected to happen.'}</p><h3>Your contact details stay private</h3><p>Your question appears as “Question author”. You can choose a public name when answering someone else, or reply as a guest.</p><h3>Answers from the guides</h3><p>Explore related guides and source references alongside the discussion. Replies retain their authorship and links to the material they use.</p><button class="f-link" id="f-owner">Owner tools</button></aside></div>
    <dialog id="f-identity"><form id="f-identity-form"><div class="f-dialog-head"><h2>Keep your conversation going</h2><button type="button" data-close aria-label="Close">×</button></div><p class="f-muted">Verify your email to ask a question, post by name, and receive replies. These contact details stay private.</p><label for="f-name">Private name *</label><input id="f-name" name="name" autocomplete="name" required maxlength="100"><label for="f-email">Private email *</label><input id="f-email" type="email" name="email" autocomplete="email" required maxlength="254"><label for="f-phone">Phone · optional</label><input id="f-phone" name="phone" type="tel" autocomplete="tel" maxlength="40"><div class="f-actions"><button class="f-primary">Send verification link</button></div><p class="f-muted" id="f-identity-message" role="status"></p></form></dialog>
    <dialog id="f-compose"><form id="f-compose-form"><div class="f-dialog-head"><h2 id="f-compose-title">Ask the community</h2><button type="button" data-close aria-label="Close">×</button></div><div id="f-question-fields"><label for="f-title">Question title *</label><input id="f-title" maxlength="180"><label for="f-context">${site === 'sajjal' ? 'Odoo version, edition, hosting, and app' : 'Tool, version, environment, and guide step'}</label><input id="f-context" maxlength="1000" placeholder="${site === 'sajjal' ? 'For example, Odoo 19 Enterprise · Odoo.sh · Sales' : 'For example, Python 3.12 · Ubuntu · Step 4'}"><p id="f-auto-tags" class="f-muted" aria-live="polite"></p><p id="f-related" class="f-muted"></p></div><div id="f-reply-fields" hidden><label for="f-mode">Public author</label><select id="f-mode"><option value="named">Use a public display name</option><option value="guest">Reply as guest</option></select><label for="f-display">Public display name</label><input id="f-display" maxlength="80"><label class="f-check"><input type="checkbox" id="f-followup">This reply includes a follow-up question</label></div><label for="f-body">Message *</label><textarea id="f-body" required maxlength="20000" placeholder="What happened? What have you tried? What would you like help with?"></textarea><label for="f-files">Attachments · optional</label><input id="f-files" type="file" multiple accept="image/jpeg,image/png,image/webp,video/mp4,application/pdf,text/plain"><small>Up to 5 files, 25 MB each. Screenshots, MP4, PDF, or text logs. Files will be public. Remove passwords and customer details before uploading.</small><div id="f-file-list" class="f-file-list"></div><label for="f-subscription">Email notifications for this thread</label><select id="f-subscription"><option value="all">All questions and answers</option><option value="direct">Direct replies only</option><option value="none">No emails</option></select><p class="f-muted" id="f-author-preview"></p><details><summary>Preview message</summary><div id="f-preview" class="f-preview"></div></details><div class="f-actions"><button class="f-primary" id="f-submit">Publish</button><span class="f-saved">Your draft is saved in this browser.</span></div><p id="f-compose-message" role="status"></p></form></dialog>
    <dialog id="f-admin"><div class="f-dialog-head"><h2>Owner tools</h2><button data-close aria-label="Close">×</button></div><form id="f-admin-form"><label for="f-admin-key">Owner access key · optional when signed in with the owner email</label><input id="f-admin-key" type="password" autocomplete="off"><div class="f-actions"><button class="f-primary">Open moderation</button></div></form><div id="f-admin-results"></div></dialog>`;
  const $ = selector => root.querySelector(selector);
  const message = text => { $('#f-message').textContent = text; };
  const saveToken = value => { token = value; sessionStorage.setItem(storageKey, token); };
  async function api(path, options = {}) {
    if (!apiReady) throw new Error('The forum service address is awaiting configuration. Posting will open once the service is connected.');
    const headers = {...(options.body instanceof FormData ? {} : {'Content-Type':'application/json'}), ...options.headers};
    if (token) headers.Authorization = `Bearer ${token}`;
    const response = await fetch(`${apiBase}/api/${site}${path}`, {...options, headers});
    const result = await response.json();
    if (response.status === 401 && token) {
      saveToken('');
      if (options.method !== 'POST') return api(path,options);
    }
    if (!response.ok) throw new Error(result.error || 'The request failed. Please try again.');
    return result;
  }
  const post = (path, body, headers) => api(path, {method:'POST', body:JSON.stringify(body), headers});
  function publicLink(topic, reply) {
    const url = new URL(pageIndex[topic]?.url || indexUrl, location.origin);
    if (!pageIndex[topic]) url.searchParams.set('topic', topic);
    url.searchParams.delete('post');
    if (reply) url.searchParams.set('post', reply);
    url.hash = '';
    return url.toString();
  }
  function restoreListState() {
    const params = new URLSearchParams(location.search);
    $('#f-search').value = params.get('q') || '';
    $('#f-tag-filter').value = params.get('tag') || '';
    $('#f-filter').value = params.get('status') || 'all';
    if (!$('#f-filter').value) $('#f-filter').value = 'all';
    const requested = Number(params.get('page'));
    page = Number.isSafeInteger(requested) && requested > 0 ? requested : 1;
  }
  function listUrl() {
    const url = new URL(indexUrl, location.origin);
    ['topic','post','q','status','page'].forEach(key => url.searchParams.delete(key));
    const search = $('#f-search').value.trim();
    if (search) url.searchParams.set('q', search);
    if ($('#f-tag-filter').value) url.searchParams.set('tag', $('#f-tag-filter').value);
    if ($('#f-filter').value !== 'all') url.searchParams.set('status', $('#f-filter').value);
    if (page > 1) url.searchParams.set('page', page);
    url.hash = '';
    return url.toString();
  }
  function tagLinks(topic) {
    return `<nav class="f-tags" aria-label="Discussion tags">${classify(topic).map(tag => {
      const url = new URL(indexUrl, location.origin);
      if (knownTags.has(tag.slug)) url.pathname += `tags/${tag.slug}/`;
      else url.searchParams.set('tag', tag.slug);
      return `<a class="f-tag" href="${escape(url.pathname + url.search)}">${escape(tag.name)}</a>`;
    }).join('')}</nav>`;
  }
  function showList() {
    current = null;
    document.title = `${site === 'sajjal' ? 'Odoo Forum' : 'Technical Discussions'} | ${ownerName}`;
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.href = new URL(indexUrl, location.origin).href;
    const needle = $('#f-search').value.trim().toLowerCase();
    const filter = $('#f-filter').value;
    const selectedTag = $('#f-tag-filter').value;
    const matches = topics.filter(topic => (!selectedTag || classify(topic).some(tag => tag.slug === selectedTag)) && `${topic.title} ${topic.context} ${classify(topic).map(tag => tag.name).join(' ')}`.toLowerCase().includes(needle) && (filter === 'all' || (filter === 'unanswered' ? topic.replies === 0 : topic.state === filter)));
    const pages = Math.max(1, Math.ceil(matches.length / pageSize));
    page = Math.min(page, pages);
    const start = (page - 1) * pageSize;
    const visible = matches.slice(start, start + pageSize);
    const numbers = Array.from({length:pages}, (_, index) => index + 1).filter(number => number === 1 || number === pages || Math.abs(number - page) <= 1);
    const controls = numbers.map((number, index) => `${index && number - numbers[index - 1] > 1 ? '<span class="f-page-gap" aria-hidden="true">…</span>' : ''}<button data-page="${number}" aria-label="Page ${number}"${number === page ? ' aria-current="page"' : ''}>${number}</button>`).join('');
    $('#f-content').innerHTML = `<p class="f-results" role="status" aria-live="polite" tabindex="-1">${matches.length ? `Showing ${start + 1}–${Math.min(start + pageSize, matches.length)} of ${matches.length} discussions` : 'No matching discussions'}</p>` + (visible.length ? visible.map(topic => `<article class="f-topic"><div class="f-meta"><span class="f-status">${escape(topic.state)}</span><time>${escape(date(topic.created))}</time><span>${topic.replies} ${topic.replies === 1 ? 'reply' : 'replies'}</span></div><h2><a href="${escape(publicLink(topic.id))}">${escape(topic.title)}</a></h2><p class="f-context">${escape(topic.context)}</p>${tagLinks(topic)}</article>`).join('') : '<p class="f-empty">No discussions here yet. Ask the first question or try another search.</p>') + (pages > 1 ? `<nav class="f-pagination" aria-label="Discussion pages"><button data-page="${page - 1}"${page === 1 ? ' disabled' : ''}>Previous</button><div class="f-page-numbers">${controls}</div><button data-page="${page + 1}"${page === pages ? ' disabled' : ''}>Next</button><span class="f-page-summary">Page ${page} of ${pages}</span></nav>` : '');
    history.replaceState({}, '', listUrl());
    hideStatic();
  }
  async function loadList() {
    const result = await api('/topics');
    topics = result.topics;
    topicsLoaded = true;
    showList();
  }
  async function openTopic(id, replyId) {
    current = await api(`/topics/${encodeURIComponent(id)}`);
    const topic = current.topic;
    root.querySelector('.f-heading h1').textContent = topic.title;
    $('#f-content').innerHTML = `<a class="f-link" id="f-back" href="${escape(indexUrl)}">All discussions</a><div class="f-meta"><span class="f-status">${escape(topic.state)}</span><time>${escape(date(topic.created))}</time></div><h2>${escape(topic.title)}</h2><p class="f-context">${escape(topic.context)}</p>${tagLinks(topic)}<div class="f-settings"><label for="f-thread-sub">Email notifications</label><select id="f-thread-sub"><option value="all">All questions and answers</option><option value="direct">Direct replies only</option><option value="none">No emails</option></select><button class="f-link" id="f-save-sub">Save preference</button></div>${topic.accepted ? '<p class="f-notice">An accepted answer is marked below. <button class="f-link" data-jump="'+escape(topic.accepted)+'">Go to answer</button></p>' : ''}<div id="f-posts"></div>${current.can_resolve ? '<button class="f-link" id="f-reopen">Reopen discussion</button>' : ''}`;
    $('#f-thread-sub').value = current.subscription;
    if (!['all','direct','none'].includes(current.subscription)) $('#f-thread-sub').value = 'all';
    const postsById = new Map(current.posts.map(reply => [reply.id, reply]));
    for (const reply of current.posts) {
      const parent = postsById.get(reply.parent);
      const card = document.createElement('article');
      card.className = `f-post${reply.kind === 'guide' ? ' f-guide' : ''}`;
      card.id = `post-${reply.id}`;
      card.innerHTML = `<div class="f-meta"><strong>${escape(reply.display)}</strong>${reply.kind === 'guide' ? '<span class="f-status">Answer from a published guide</span>' : reply.kind === 'owner' ? '<span class="f-status">Site owner</span>' : ''}${topic.accepted === reply.id ? '<span class="f-status">Accepted answer</span>' : ''}<time datetime="${new Date(reply.created * 1000).toISOString()}">${escape(date(reply.created))}</time></div>${parent ? '<div class="f-parent">Replying to <button class="f-link" data-jump="'+escape(parent.id)+'">'+escape(parent.display)+'</button></div>' : ''}<div class="f-post-body"></div><div class="f-files"></div><div class="f-post-actions"><button class="f-link" data-reply="${escape(reply.id)}">Reply</button><button class="f-link" data-copy="${escape(reply.id)}">Copy link</button><button class="f-link" data-report="${escape(reply.id)}">Report</button>${current.can_resolve && reply.parent ? '<button class="f-link" data-accept="'+escape(reply.id)+'">Accept answer and resolve</button>' : ''}${adminKey ? '<button class="f-link" data-hide="'+escape(reply.id)+'">Hide post</button>' : ''}</div>`;
      renderPostBody(card.querySelector('.f-post-body'), reply.body);
      if (reply.source && /^https:\/\//.test(reply.source)) {
        const source = document.createElement('a'); source.href = reply.source; source.textContent = reply.source.includes('/forum/') ? 'Source discussion' : 'Read the source guide'; source.rel = 'noopener'; source.target = '_blank'; card.querySelector('.f-post-body').append(document.createElement('br'), source);
      }
      for (const file of reply.files) {
        const link = document.createElement('a'); link.href = `${apiBase}/api/${site}/uploads/${encodeURIComponent(file.id)}`; link.textContent = file.name; link.target = '_blank'; link.rel = 'noopener'; card.querySelector('.f-files').append(link);
      }
      $('#f-posts').append(card);
    }
    document.title = `${topic.title} | ${ownerName}`;
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical && pageIndex[id]) canonical.href = new URL(pageIndex[id].url, location.origin).href;
    const description = document.querySelector('meta[name="description"]');
    if (description) description.content = (current.posts.find(post => !post.parent)?.body || topic.title).replace(/\s+/g,' ').slice(0,155);
    hideStatic();
    if (replyId) jump(replyId);
  }
  function renderPostBody(element, body) {
    const text = String(body || '');
    element.textContent = '';
    let end = 0;
    for (const match of text.matchAll(/https:\/\/[^\s<>]+/g)) {
      element.append(document.createTextNode(text.slice(end, match.index)));
      const link = document.createElement('a');
      link.href = match[0];
      link.textContent = match[0];
      link.rel = 'noopener noreferrer';
      if (!match[0].startsWith(location.origin + '/')) link.target = '_blank';
      element.append(link);
      end = match.index + match[0].length;
    }
    element.append(document.createTextNode(text.slice(end)));
  }
  function jump(id) {
    const element = document.getElementById(`post-${id}`);
    if (element) { element.scrollIntoView({behavior:'smooth',block:'center'}); element.classList.add('f-highlight'); }
  }
  function updateTagPreview() {
    $('#f-auto-tags').textContent = 'Tags added automatically: ' + classify({title:$('#f-title').value,context:$('#f-context').value}).map(tag => tag.name).join(' · ');
  }
  function saveDraft() {
    const key = composingReply ? `${storageKey}-reply-draft` : `${storageKey}-draft`;
    localStorage.setItem(key, JSON.stringify({title:$('#f-title').value,body:$('#f-body').value,context:$('#f-context').value,parent:parentId,topic:current?.topic.id,request_key:requestKey}));
    $('#f-preview').textContent = $('#f-body').value;
    updateTagPreview();
  }
  function compose(reply) {
    composingReply = Boolean(reply);
    requestKey = crypto.randomUUID();
    parentId = reply?.id || '';
    parentName = reply?.display || '';
    attachedFiles = [];
    $('#f-files').value = '';
    $('#f-file-list').textContent = '';
    $('#f-compose-message').textContent = '';
    $('#f-question-fields').hidden = composingReply;
    $('#f-reply-fields').hidden = !composingReply;
    $('#f-title').required = !composingReply;
    $('#f-compose-title').textContent = composingReply ? `Reply to ${parentName}` : 'Ask the community';
    $('#f-body').value = '';
    if (reply) {
      try { const draft = JSON.parse(localStorage.getItem(`${storageKey}-reply-draft`) || '{}'); if (draft.parent === reply.id) { $('#f-body').value = draft.body || ''; requestKey = draft.request_key || requestKey; } } catch (_) { /* Ignore an invalid draft. */ }
    }
    if (!reply) {
      let draft = {};
      try { draft = JSON.parse(localStorage.getItem(`${storageKey}-draft`) || '{}'); } catch (_) { /* Ignore an old draft with an invalid format. */ }
      requestKey = draft.request_key || requestKey;
      const guideTitle = guideContext.get('title') || query.get('title');
      $('#f-title').value = draft.title || (guideTitle ? `Question about ${guideTitle}`.slice(0,180) : '');
      $('#f-context').value = draft.context || guideContext.get('guide') || query.get('guide') || '';
      $('#f-body').value = draft.body || '';
    }
    $('#f-author-preview').textContent = composingReply ? 'Preview your public display name before publishing. The original question author keeps their anonymous label.' : 'Public author · Question author. Your contact details stay private.';
    $('#f-preview').textContent = $('#f-body').value;
    updateTagPreview();
    $('#f-compose').showModal();
  }
  root.addEventListener('click', async event => {
    const target = event.target.closest('button');
    if (!target) return;
    try {
      if (target.hasAttribute('data-close')) return target.closest('dialog').close();
      if (target.dataset.topic) { history.pushState({},'',publicLink(target.dataset.topic)); await openTopic(target.dataset.topic); }
      if (target.dataset.jump) jump(target.dataset.jump);
      if (target.id === 'f-back') { history.pushState({},'',listUrl()); await loadList(); }
      if (target.dataset.page) {
        page = Number(target.dataset.page);
        history.pushState({}, '', listUrl());
        showList();
        $('#f-content .f-results').focus({preventScroll:true});
        $('#f-content').scrollIntoView({behavior:'smooth',block:'start'});
      }
      if (target.id === 'f-ask') compose();
      if (target.id === 'f-signin') $('#f-identity').showModal();
      if (target.dataset.reply) compose(current.posts.find(reply => reply.id === target.dataset.reply));
      if (target.dataset.copy) { await navigator.clipboard.writeText(publicLink(current.topic.id,target.dataset.copy)); message('Reply link copied.'); }
      if (target.dataset.report) { const reason = prompt('What should the moderator review?'); if (reason) { await post('/reports',{post:target.dataset.report,reason}); message('Report sent to the moderator.'); } }
      if (target.dataset.accept) { await post(`/topics/${current.topic.id}/resolve`,{accepted:target.dataset.accept,state:'Resolved'}); await openTopic(current.topic.id); }
      if (target.id === 'f-reopen') { await post(`/topics/${current.topic.id}/resolve`,{state:'Open'}); await openTopic(current.topic.id); }
      if (target.id === 'f-save-sub') { await post(`/topics/${current.topic.id}/subscription`,{mode:$('#f-thread-sub').value}); message('Email preference saved.'); }
      if (target.id === 'f-owner') $('#f-admin').showModal();
      if (target.dataset.hide) { await post('/moderate',{post:target.dataset.hide,hidden:true},{'X-Admin-Key':adminKey}); await openTopic(current.topic.id); }
    } catch (error) { message(error.message); }
  });
  const resetList = () => {
    page = 1;
    if (topicsLoaded) showList();
    else loadList().catch(error => message(error.message));
  };
  $('#f-search').addEventListener('input', resetList);
  $('#f-filter').addEventListener('change', resetList);
  $('#f-tag-filter').addEventListener('change', resetList);
  $('#f-title').addEventListener('input', () => {
    saveDraft();
    const phrase = $('#f-title').value.toLowerCase();
    $('#f-related').textContent = phrase.length > 5 && topics.some(topic => topic.title.toLowerCase().includes(phrase)) ? 'A similar discussion exists. Search the discussions before publishing.' : '';
  });
  $('#f-body').addEventListener('input', saveDraft);
  $('#f-context').addEventListener('input', saveDraft);
  $('#f-mode').addEventListener('change', () => {
    const guest = $('#f-mode').value === 'guest';
    $('#f-display').disabled = guest;
    $('#f-author-preview').textContent = guest ? 'Public author · Guest. Verify your email if you would like notifications.' : 'Your chosen display name appears publicly on this reply.';
  });
  $('#f-identity-form').addEventListener('submit', async event => {
    event.preventDefault();
    const button = event.submitter;
    button.disabled = true;
    try { const data = {...Object.fromEntries(new FormData(event.target)),return_topic:current?.topic.id || ''}; const result = await post('/identity',data); $('#f-identity-message').textContent = result.message; }
    catch (error) { $('#f-identity-message').textContent = error.message; }
    finally { button.disabled = false; }
  });
  $('#f-compose-form').addEventListener('submit', async event => {
    event.preventDefault();
    const submit = $('#f-submit');
    submit.disabled = true;
    try {
      const guest = composingReply && $('#f-mode').value === 'guest';
      if (!verified() && !guest && !adminKey) {
        saveDraft();
        $('#f-compose').close(); $('#f-identity').showModal();
        throw new Error('Your draft is saved. Verify your email, then return to publish.');
      }
      if (!token && guest) saveToken((await post('/guest',{})).token);
      const selected = [...$('#f-files').files];
      if (selected.length > 5 || selected.some(file => file.size > 25*1024*1024)) throw new Error('Choose up to five files of 25 MB each.');
      for (let index = attachedFiles.length; index < selected.length; index++) {
        $('#f-compose-message').textContent = `Uploading ${index + 1} of ${selected.length}…`;
        const form = new FormData();
        let file = selected[index];
        if (file.type === 'image/webp') {
          const bitmap = await createImageBitmap(file);
          const canvas = document.createElement('canvas');
          canvas.width = bitmap.width; canvas.height = bitmap.height;
          canvas.getContext('2d').drawImage(bitmap,0,0);
          bitmap.close();
          const blob = await new Promise(resolve => canvas.toBlob(resolve,'image/jpeg',0.9));
          if (!blob) throw new Error('The image could not be converted. Please upload JPG or PNG.');
          file = new File([blob],file.name.replace(/\.webp$/i,'.jpg'),{type:'image/jpeg'});
        }
        form.append('file',file);
        attachedFiles.push((await api('/uploads',{method:'POST',body:form})).id);
      }
      const body = {body:$('#f-body').value,files:attachedFiles,subscription:$('#f-subscription').value,request_key:requestKey};
      let result;
      if (composingReply) {
        Object.assign(body,{parent:parentId,guest,display:$('#f-display').value,question:$('#f-followup').checked});
        result = await post(`/topics/${current.topic.id}/posts`,body,adminKey ? {'X-Admin-Key':adminKey} : {});
        if (result.token) saveToken(result.token);
        await openTopic(current.topic.id,result.id);
      } else {
        Object.assign(body,{title:$('#f-title').value,context:$('#f-context').value});
        result = await post('/topics',body);
        if (root.dataset.topicId) {
          localStorage.removeItem(`${storageKey}-draft`);
          location.assign(publicLink(result.id,result.post));
          return;
        }
        history.pushState({},'',publicLink(result.id,result.post));
        await openTopic(result.id,result.post);
      }
      localStorage.removeItem(composingReply ? `${storageKey}-reply-draft` : `${storageKey}-draft`);
      $('#f-compose').close();
      message('Published. Your conversation is ready for replies.');
    } catch (error) { $('#f-compose-message').textContent = error.message; message(error.message); }
    finally { submit.disabled = false; }
  });
  $('#f-files').addEventListener('change', () => {
    attachedFiles = [];
    $('#f-file-list').textContent = [...$('#f-files').files].map(file => file.name).join(' · ');
  });
  $('#f-admin-form').addEventListener('submit', async event => {
    event.preventDefault();
    try {
      const candidate = $('#f-admin-key').value;
      const result = await api('/admin',{headers:{'X-Admin-Key':candidate}});
      adminKey = candidate;
      $('#f-admin-key').value = '';
      $('#f-admin-results').textContent = `${result.reports.length} reports · ${result.mail.length} queued or failed emails. Open a discussion to publish an owner reply or hide a post.`;
      for (const report of result.reports) {
        const paragraph = document.createElement('p'); paragraph.textContent = `Reported post ${report.post} — ${report.reason}`; $('#f-admin-results').append(paragraph);
      }
      if (current) await openTopic(current.topic.id);
    } catch (error) { $('#f-admin-results').textContent = error.message; }
  });
  async function start() {
    try {
      if (!apiReady) { message('The forum page is ready. The owner needs to connect its server address to enable discussions and uploads.'); $('#f-content').innerHTML = '<p class="f-empty">Discussions will appear here when the forum service is connected.</p>'; return; }
      const hash = new URLSearchParams(location.hash.slice(1));
      const justVerified = hash.has('verify');
      if (hash.has('verify')) { saveToken((await post('/verify',{token:hash.get('verify')})).token); history.replaceState({},'',location.pathname+location.search); message('Email verified. Open “Ask a question” to restore and publish your draft.'); }
      if (hash.has('unsubscribe')) { await post('/unsubscribe',{token:hash.get('unsubscribe')}); history.replaceState({},'',location.pathname+location.search); message('Unsubscribed from this discussion.'); }
      const config = await api('/config');
      if (!config.email_ready) message('The forum server is connected. Email verification and notifications are awaiting the email-provider configuration.');
      else if (!config.posting_ready) message('Forum authentication is awaiting configuration.');
      restoreListState();
      const initialTopic = query.get('topic') || root.dataset.topicId;
      if (initialTopic) await openTopic(initialTopic,query.get('post'));
      else await loadList();
      if (justVerified && current) {
        try { const draft = JSON.parse(localStorage.getItem(`${storageKey}-reply-draft`) || '{}'); const parent = current.posts.find(reply => reply.id === draft.parent); if (parent) compose(parent); } catch (_) { /* An old draft can be ignored. */ }
      }
    } catch (error) { message(error.message); }
  }
  window.addEventListener('popstate', () => { const params=new URLSearchParams(location.search); restoreListState(); ((params.get('topic') || root.dataset.topicId) ? openTopic(params.get('topic') || root.dataset.topicId,params.get('post')) : loadList()).catch(error => message(error.message)); });
  start();
})();
