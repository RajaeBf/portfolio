import {projects, experience, education, skills} from './cv.mjs';

function element(tag, content, className) {
  const node = document.createElement(tag);
  node.textContent = content;
  if (className) node.className = className;
  return node;
}

function tagList(labels) {
  const tags = element('div', '', 'tags');
  tags.append(...labels.map(label => element('span', label, 'tag')));
  return tags;
}

function card(id, title) {
  const article = element('article', '', 'card');
  article.id = id;
  article.append(element('h3', title));
  return article;
}

for (const [id, title, technology, description] of projects) {
  const article = card(id, title);
  article.append(element('p', description), tagList(technology.split(' · ')));
  document.getElementById('project-list').append(article);
}
for (const [id, title, meta, description, technology] of experience) {
  const article = card(id, title);
  article.prepend(element('p', meta, 'stage-meta'));
  article.append(element('p', description));
  if (technology.length) article.append(tagList(technology));
  document.getElementById('stage-list').append(article);
}
for (const [id, title, date, institution] of education) {
  const article = element('article', '');
  article.id = id;
  const details = element('div', '');
  details.append(element('h3', title), element('p', institution));
  article.append(element('div', date, 'date'), details);
  document.getElementById('education-list').append(article);
}
for (const [id, title, technology] of skills) {
  const article = card(id, title);
  article.append(tagList(technology));
  document.getElementById(id === 'langues' ? 'languages' : 'skill-list').append(article);
}
