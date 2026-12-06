// Les jeux sont décrits dans assets/games.json (copie de secours : assets/games-fallback.js)
// url : chemin vers le jeu ("" = bouton « Soon »)  |  color : couleur de la jaquette
const grid = document.getElementById('games-grid');

function render(games) {
  games.forEach(g => {
    const card = document.createElement('article');
    card.className = 'card';

    const cover = document.createElement('div');
    cover.className = 'cover';
    cover.style.backgroundColor = g.color || '#ff5722';
    if (g.image) {
      const img = document.createElement('img');
      img.src = g.image;
      img.alt = g.title;
      img.loading = 'lazy';
      img.addEventListener('error', () => img.remove());
      cover.appendChild(img);
    }

    const body = document.createElement('div');
    body.className = 'card-body';

    const h = document.createElement('h2');
    h.textContent = g.title;

    const p = document.createElement('p');
    p.textContent = g.desc || '';

    const tags = document.createElement('div');
    tags.className = 'tags';
    (g.tags || []).forEach(t => {
      const s = document.createElement('span');
      s.className = 'tag';
      s.textContent = t;
      tags.appendChild(s);
    });

    const a = document.createElement('a');
    a.className = 'btn';
    if (g.url) {
      a.href = g.url;
      a.textContent = 'Play';
    } else {
      a.textContent = 'Soon';
      a.setAttribute('aria-disabled', 'true');
    }

    body.append(h, tags, p, a);
    card.append(cover, body);
    grid.appendChild(card);
  });
}

fetch('assets/games.json')
  .then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
  .catch(() => window.GAMES_FALLBACK)
  .then(data => {
    if (!data || !data.games) throw new Error('no data');
    render(data.games);
  })
  .catch(() => {
    const n = document.createElement('p');
    n.className = 'notice';
    n.textContent = 'Impossible de charger la liste des jeux.';
    grid.appendChild(n);
  });
