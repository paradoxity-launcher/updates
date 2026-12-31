// Everything on this page that changes comes from the signed list the launcher reads too.
const $ = id => document.getElementById(id);
const size = n => n >= 1e9 ? `${(n / 1e9).toFixed(2)} GB` : `${n < 1e7 ? (n / 1e6).toFixed(1) : Math.round(n / 1e6)} MB`;
const make = (tag, text, more = {}) => Object.assign(document.createElement(tag), { textContent: text }, more);
const web = url => typeof url === 'string' && url.startsWith('https://');
const from = (game, path) => (web(game.at?.[0]) ? game.at[0] : '') + path;

/** Its picture, or its name in light of its own colour. */
function cover(game) {
  const path = game.art?.cover?.path;
  if (path) return make('img', '', { className: 'cover', src: from(game, path), alt: '', loading: 'lazy' });
  const plain = make('div', game.title, { className: 'cover none' });
  if (/^#[0-9a-f]{6}$/i.test(game.colour ?? '')) plain.style.setProperty('--light', game.colour);
  return plain;
}

/** What a player has to have before it runs. */
const needs = game => game.disc ? 'Needs your own disc image' : game.copy ? `Needs your own ${game.copy} from a PC` : '';

/** Only announced: nothing to load yet. */
function later(game) {
  const box = make('li', '', { id: game.id });
  box.append(cover(game), make('h3', game.title), make('p', 'Coming soon'));
  if (game.notes) box.append(make('p', game.notes));
  return box;
}

/** A game whose notes begin with "Alpha." or "Beta." says so on its card. */
const early = game => /^(alpha|beta)\b/i.exec(game.notes ?? '')?.[0] ?? '';

function card(game) {
  const box = make('li', '', { id: game.id });
  box.append(cover(game), make('h3', game.title), make('p', [early(game), game.version, size(game.size)].filter(Boolean).join(' · ')));
  if (needs(game)) box.append(make('p', needs(game)));
  const links = make('div', '');
  for (const l of game.links ?? []) if (web(l.url)) links.append(make('a', l.title, { href: l.url }));
  links.append(make('a', 'File', { href: from(game, game.pack), download: '' }));
  box.append(links);
  return box;
}

try {
  const answer = await fetch('feed.json', { cache: 'no-cache' });
  // No list at all: nothing was ever given out from here.
  const list = answer.status === 404 ? { games: [] } : JSON.parse(new TextDecoder().decode(Uint8Array.from(atob((await answer.json()).catalog), c => c.charCodeAt(0))));
  const app = list.games.filter(g => g.kind === 'launcher').sort((a, b) => b.version_code - a.version_code)[0];
  if (app) {
    $('get').href = from(app, app.pack);
    $('get').textContent = 'Download for Android';
    $('about').textContent = `Version ${app.version}, ${size(app.size)}`;
    $('hash').textContent = app.sha256;
  } else {
    $('get').textContent = 'The launcher on GitHub';
    $('about').textContent = 'The first version isn\u2019t out yet. It will be right here.';
    $('file').hidden = true;
  }
  const games = list.games.filter(g => g.kind === 'game' || !g.kind).sort((a, b) => a.title.localeCompare(b.title));
  const soon = (list.soon ?? []).filter(s => s.id && s.title);
  if (games.length || soon.length) {
    $('list').append(...games.map(card), ...soon.map(later));
    $('games').hidden = false;
  }
  const packer = list.things?.find(t => t.id === 'packer' && web(t.url));
  if (packer) {
    $('packer-get').href = packer.url;
    $('packer-about').textContent = `Version ${packer.version}, ${size(packer.size)}`;
    $('packer').hidden = false;
  }
  if (location.hash) document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView();
} catch {
  $('about').textContent = 'The list can\u2019t be read right now. Please try again in a minute.';
}
