// Génère l'accueil, /jeux/ et /utilitaire/ :  node tools/build.mjs
// NE PAS DÉPLACER : <jeu>/privacy.html, <jeu>/politique_de_confidentialite.html, <jeu>/config.json,
// style.css et app-ads.txt. Leurs adresses sont utilisées par les applis, la Play Console et AdMob.
// Jeu publié sur Google Play ? Remplir son champ "play" (adresse de la fiche) ci-dessous puis relancer.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const URL0 = 'https://leobek.github.io';
const P = 'privacy.html', PC = 'politique_de_confidentialite.html';

const JEUX = [
  { s: 'cocoricoup', n: 'Cocoricoup', t: 'Les 8 jeux du jour 100 % France', web: 'https://cocoricoup.com', aff: 1, i: 'Un petit rendez-vous quotidien, à jouer tout de suite dans le navigateur, sans inscription.', l: ['Devine un prénom à sa courbe de naissances', 'Trouve une expression cachée dans des emojis', 'Range 16 mots en 4 familles, sans tomber dans les pièges', 'Et aussi la ville mystère, la frise, les prix d’autrefois…'] },
  { s: 'myrthos', n: 'Myrthos', t: 'Façonne la grotte, crée la merveille', p: P, i: 'Un jeu de réflexion au cœur de grottes de calcaire, de glace, de cristal et de lave.', l: ['100 niveaux répartis dans 5 grottes', 'Un défi du jour'] },
  { s: 'crepio', n: 'Crêpio', t: 'Retourne la pile, régale les clients', p: P, i: 'Chaque client commande une pile de crêpes dans un ordre précis. Glisse la spatule, retourne la pile et sers en un minimum de coups.', l: ['Plus de 1 000 niveaux courts', 'Une crêperie à décorer', 'Un défi du jour, jouable hors connexion'] },
  { s: 'lampio', n: 'Lampio', t: 'Rallume le village, une guirlande à la fois', p: P, i: 'Tends les guirlandes de maison en maison, sans jamais les croiser, et illumine tout le village.', l: ['600 niveaux, une seule solution à chaque fois', '5 mondes, du Village des neiges à la Nuit des citrouilles', 'Ni chrono ni vies : tu joues à ton rythme'] },
  { s: 'ombrio', n: 'Ombrio', t: 'Joue avec les ombres, fais tout fleurir', p: P, i: 'Chaque fleur veut sa juste part de soleil. Plante les arbres au bon endroit et joue avec leurs ombres.', l: ['600 niveaux à résoudre par déduction', '5 jardins, du Potager au Jardin d’hiver', 'Un jardin à décorer, jouable hors connexion'] },
  { s: 'phario', n: 'Phario', t: 'Gardien du phare', p: P, i: 'Allume ton phare, guide les bateaux et fais briller tout un archipel. Un jeu tout doux qui avance même quand il est fermé.', l: ['5 îles à illuminer', 'Des tempêtes où guider les bateaux toi-même', 'Pilou, ta mouette de compagnie'] },
  { s: 'scarfinity', n: 'Scarfinity', t: 'L’écharpe infinie', p: P, i: 'Mamie Jeanne tricote une écharpe sans fin, du salon jusqu’au bout de l’univers. Le club continue même quand tu n’es pas là.', l: ['24 cartes postales à collectionner', 'Tout un club de tricot à recruter', 'Bobine, la chatte qui emmêle les pelotes'] },
  { s: 'resonance', n: 'Résonance : Point de rupture', t: 'Fais vibrer la tour', p: PC, i: 'Chaque structure a sa fréquence. Tourne la molette, trouve-la, tiens-la… et regarde tout s’écrouler.', l: ['60 niveaux dans 6 mondes', 'Des bâtiments à épargner, des réactions en chaîne', 'Un défi du jour'] },
  { s: 'gouttes', n: 'Gouttes : Pluie sur la vitre', t: 'Pousse, fusionne, dégage la vue', p: PC, i: 'Pousse les gouttes, fusionne-les et dégage la vue derrière la buée. Calme et malin.', l: ['80 vitres, 8 fenêtres', 'Un mode Averse sans fin', 'Un défi du jour'] },
  { s: 'pieuvre', n: 'Pieuvre : Cache-cache marin', t: 'Fonds-toi dans le décor', p: PC, i: 'Tu es une petite pieuvre. Fonds-toi dans le décor, file d’une cachette à l’autre et passe sous le nez des prédateurs.', l: ['60 niveaux, du Lagon aux Abysses', 'Camouflage, jet d’eau et nuage d’encre', 'Une fuite sans fin et un défi du jour'] },
  { s: 'gerris', n: 'Gerris', t: 'Patineur d’étang', p: PC, i: 'Tu es un gerris, l’insecte qui marche sur l’eau. Suis les ondes des proies, attrape-les et saute avant que le poisson morde.', l: ['60 niveaux, du printemps à l’hiver', 'Un étang sans fin et un défi du jour', 'De vraies ondes qui se croisent et rebondissent'] },
  { s: 'tastemates', n: 'Tastemates', t: 'La dégustation à l’aveugle', p: PC, soiree: 1, i: 'Marque nationale ou premier prix ? Goûtez, devinez et découvrez la vérité, avec un seul téléphone.', l: ['De 2 à 12 joueurs', '27 idées de dégustation, ou les vôtres', 'Une grande révélation, lettre par lettre'] },
  { s: 'kezaboum', n: 'Kézaboum !', t: 'Le jeu de soirée sonore', p: PC, soiree: 1, i: 'Chacun enregistre en secret un bruit de la maison. Les autres doivent deviner ce que c’est !', l: ['De 3 à 10 joueurs, un seul téléphone', 'Des sons de 6 secondes au plus', 'Les enregistrements ne quittent jamais le téléphone'] },
  { s: 'pieceaconviction', n: 'Pièce à conviction', t: 'L’enquête à la maison', p: PC, soiree: 1, i: 'Votre maison devient la scène de l’enquête : vos vraies pièces, vos vrais objets, et un seul téléphone.', l: ['De 3 à 8 joueurs', '4 affaires originales', 'Un carnet de détective qui se remplit tout seul'] },
];
const SITES = [
  { s: 'joindreunhumain', n: 'Joindre un Humain', t: 'Parler enfin à une vraie personne', web: 'https://joindreunhumain.com', i: 'Le bon numéro, les touches à taper et les horaires pour joindre quelqu’un, service par service.', l: ['100 services : administrations, télécoms, énergie, banques…', 'Les numéros officiels non surtaxés', 'Que faire quand personne ne répond'] },
  { s: 'sportenlibre', n: 'Sport en Libre', t: 'Les terrains gratuits près de chez toi', web: 'https://sportenlibre.com', aff: 1, i: 'City-stades, skateparks, street workout, basket… Trouve où faire du sport gratuitement, partout en France.', l: ['Plus de 23 000 lieux en accès libre', 'Une page par ville', 'Sans inscription'] },
  { s: 'horatools', n: 'Horatools', t: 'Les calculs d’heures et de dates', web: 'https://horatools.com', aff: 1, i: 'Des outils rapides pour tout ce qui touche au temps, sans rien installer.', l: ['Heures travaillées et jours ouvrés', 'Numéro de semaine, âge, fuseaux horaires', 'Chronomètre'] },
  { s: '3dmalin', n: '3D Malin', t: 'L’impression 3D expliquée simplement', web: 'https://3dmalin.com', aff: 1, i: 'Choisir son imprimante, régler ses filaments et réparer une impression ratée.', l: ['Des guides de dépannage', 'Des calculateurs gratuits', 'Des idées à imprimer'] },
  { s: 'fildepoche', n: 'Fil de Poche', t: 'Bien débuter et progresser en couture', web: 'https://fildepoche.com', aff: 1, i: 'Des guides pour bien choisir son matériel, et des outils pour préparer ses projets.', l: ['Calculateurs de tissu', 'Tableaux de tailles', 'Patrons gratuits'] },
  { s: 'studiodepoche', n: 'Studio de Poche', t: 'Filmer et jouer avec son smartphone', web: 'https://studiodepoche.com', aff: 1, i: 'Le matériel utile pour filmer, streamer et jouer avec un téléphone, sans se ruiner.', l: ['Micros, lumières et trépieds', 'Stabilisateurs et manettes', 'Des guides d’achat clairs'] },
];

const esc = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const icon = (j, r, cat) => j.p ? `${r}${j.s === 'myrthos' ? '' : j.s + '/'}icon.png` : `${r}assets/${cat}/${j.s}/icon.svg`;
const write = (f, h) => { fs.mkdirSync(path.dirname(path.join(ROOT, f)), { recursive: true }); fs.writeFileSync(path.join(ROOT, f), h); };
const page = ({ url, r, title, desc, img, body, nav }) => `<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${URL0}${url}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${URL0}${url}">
<meta property="og:type" content="website">
<meta property="og:image" content="${URL0}${img || '/icon.png'}">
<meta name="theme-color" content="#14293A">
<link rel="icon" href="${r}icon.png">
<link rel="stylesheet" href="${r}assets/site.css">
</head>
<body>
<header><a class="brand" href="${r || './'}">Leo Studio</a><nav><a href="${r}jeux/"${nav === 'jeux' ? ' aria-current="page"' : ''}>Jeux</a><a href="${r}utilitaire/"${nav === 'utilitaire' ? ' aria-current="page"' : ''}>Utilitaires</a></nav></header>
<main>
${body}
</main>
<footer>Contact : <a href="mailto:leo.studio.android@gmail.com">leo.studio.android@gmail.com</a></footer>
</body>
</html>
`;
const row = (j, r, cat) => `<li><a class="row" href="${r}${cat}/${j.s}/"><img src="${icon(j, r, cat)}" alt="" width="64" height="64" loading="lazy"><span><strong>${j.n}</strong><span>${j.t}</span></span></a></li>`;
const list = (a, r, cat) => `<ul class="list">\n${a.map(j => row(j, r, cat)).join('\n')}\n</ul>`;

write('index.html', page({ url: '/', r: '', title: 'Leo Studio : jeux et sites utiles', desc: 'Des jeux à découvrir et des sites gratuits pour se simplifier le quotidien.', body: `<h1>Jouer un peu,<br>se simplifier la vie.</h1>
<div class="doors">
<a class="door jeux" href="jeux/"><strong>Jeux</strong><span>Casse-têtes, jeux de soirée et défis du jour</span><span class="icons">${JEUX.slice(1, 6).map(j => `<img src="${icon(j, '', 'jeux')}" alt="" width="48" height="48">`).join('')}</span></a>
<a class="door util" href="utilitaire/"><strong>Utilitaires</strong><span>Des sites gratuits pour le quotidien</span><span class="icons">${SITES.slice(0, 5).map(j => `<img src="${icon(j, '', 'utilitaire')}" alt="" width="48" height="48">`).join('')}</span></a>
</div>` }));
const mob = JEUX.filter(j => j.p);
write('jeux/index.html', page({ url: '/jeux/', r: '../', nav: 'jeux', title: 'Jeux – Leo Studio', desc: 'Casse-têtes, jeux tout doux, jeux de soirée et défis du jour.', body: `<h1>Jeux</h1>
<h2>À jouer maintenant</h2>
${list(JEUX.filter(j => j.web), '../', 'jeux')}
<h2>Sur mobile</h2>
${mob.some(j => !j.play) ? '<p class="note">Les jeux Android arrivent bientôt sur Google Play.</p>\n' : ''}${list(mob.filter(j => !j.soiree), '../', 'jeux')}
<h2>Entre amis</h2>
${list(mob.filter(j => j.soiree), '../', 'jeux')}` }));
write('utilitaire/index.html', page({ url: '/utilitaire/', r: '../', nav: 'utilitaire', title: 'Utilitaires – Leo Studio', desc: 'Des sites gratuits pour joindre un service, trouver un terrain de sport, calculer des heures, imprimer en 3D, coudre ou filmer.', body: `<h1>Utilitaires</h1>
<p class="note">Des sites gratuits, sans inscription.</p>
${list(SITES, '../', 'utilitaire')}` }));

for (const [cat, arr] of [['jeux', JEUX], ['utilitaire', SITES]]) for (const j of arr) {
  const r = '../../', dir = path.join(ROOT, 'assets', cat, j.s);
  const shots = fs.readdirSync(dir).filter(f => f.endsWith('.webp')).sort();
  const cta = j.web ? `<a class="btn" href="${j.web}">${cat === 'jeux' ? 'Jouer sur' : 'Ouvrir'} ${j.web.replace('https://', '')}</a>` : j.play ? `<a class="btn" href="${j.play}">Télécharger sur Google Play</a>` : '<span class="soon">Bientôt sur Google Play</span>';
  write(`${cat}/${j.s}/index.html`, page({ url: `/${cat}/${j.s}/`, r, nav: cat, title: `${j.n} – ${j.t.toLowerCase().replace('france', 'France').replace('3d', '3D')}`, desc: j.i, img: `/assets/${cat}/${j.s}/1.webp`, body: `<p class="back"><a href="../">← ${cat === 'jeux' ? 'Tous les jeux' : 'Tous les utilitaires'}</a></p>
<div class="head"><img src="${icon(j, r, cat)}" alt="" width="88" height="88"><div><h1>${j.n}</h1><p>${j.t}</p></div></div>
<p class="intro">${j.i}</p>
${cta}
<div class="${j.web ? 'wide' : 'shots'}">${shots.map((f, k) => `<img src="${r}assets/${cat}/${j.s}/${f}" alt="${j.web ? `Aperçu de ${esc(j.n)}` : `${esc(j.n)}, capture ${k + 1}`}" ${j.web ? 'width="900" height="472"' : 'width="420" height="746"'}>`).join('')}</div>
<ul class="facts">${j.l.map(x => `<li>${x}</li>`).join('')}</ul>
${j.p ? `<p class="note">Gratuit, financé par la publicité.<br><a href="${r}${j.s}/${j.p}">Politique de confidentialité</a> · <a href="${r}${j.s}/${j.p}#en" lang="en">Privacy policy</a></p>` : j.aff ? '<p class="note">Site gratuit. Certaines pages contiennent des liens affiliés Amazon.</p>' : '<p class="note">Site gratuit et indépendant des services présentés.</p>'}` }));
  if (j.p) write(`${j.s}/index.html`, `<!doctype html>
<html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${j.n}</title>
<link rel="canonical" href="${URL0}/jeux/${j.s}/"><meta http-equiv="refresh" content="0; url=../jeux/${j.s}/"></head>
<body><p><a href="../jeux/${j.s}/">${j.n}</a> · <a href="${j.p}">Politique de confidentialité / Privacy policy</a></p></body></html>
`);
}
write('404.html', page({ url: '/', r: '/', title: 'Page introuvable – Leo Studio', desc: 'Cette page n’existe pas.', body: '<h1>Page introuvable</h1>\n<p class="intro">Cette adresse ne mène nulle part.</p>\n<a class="btn" href="/">Retour à l’accueil</a>' }));
console.log(JEUX.length, 'jeux,', SITES.length, 'sites');
