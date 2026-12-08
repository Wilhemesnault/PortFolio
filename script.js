/* ══════════════════════════════════════════════════════════════
   Portfolio — Wilhem Esnault · BTS SIO SISR

   ▸ Pour ajouter une mission de stage : ajoute une entrée dans
     MISSIONS (avec color: 1 à 5). Le panneau, la fiche plein écran
     et la navigation se construisent tout seuls.
   ══════════════════════════════════════════════════════════════ */

'use strict';

/* ─────────────────────────────────────────────
   1. DONNÉES — missions de stage
   ───────────────────────────────────────────── */

var MISSIONS = [
  {
    id: 's1',
    color: 1,
    tag: 'Réseau & sécurité',
    title: 'Infrastructure Réseau et Périmétrique',
    intro: 'Cette mission traite de la mise en place de la fondation et de la sécurité du réseau. (VM Proxmox)',
    banner: 'IMG/mission-reseau.png',
    goal: "Déployer l'infrastructure réseau de base et un système de stockage centralisé pour sécuriser les flux de données et assurer la disponibilité des services partagés.",
    tools: ['pfSense', 'TrueNAS', 'ZFS', 'Proxmox'],
    sections: [
      {
        h: 'Installation et configuration de pfSense',
        points: [
          ['Rôle du pare-feu', "J'ai installé pfSense pour servir de routeur et de pare-feu principal. Son rôle est de filtrer tout ce qui entre et sort de l'infrastructure pour protéger le réseau interne contre les menaces extérieures."],
          ['Configuration réseau', "J'ai configuré deux interfaces réseau distinctes : l'une pour l'accès à Internet (WAN) et l'autre pour le réseau interne (LAN). Cela permet de créer une séparation nette entre le monde extérieur et les machines virtuelles de l'entreprise."],
          ['Gestion du trafic', "J'ai défini les règles de base pour que les machines virtuelles puissent communiquer entre elles et accéder à Internet, tout en contrôlant les accès pour maintenir la sécurité."]
        ],
        img: 'IMG/PfSense.png',
        cap: 'Interface de configuration de pfSense'
      },
      {
        h: 'Mise en place du NAS avec TrueNAS',
        points: [
          ['Création du serveur de stockage', "J'ai installé TrueNAS sur une machine virtuelle dédiée. Ce serveur centralise tous les fichiers de l'entreprise afin de faciliter leur partage et leur sauvegarde."],
          ['Gestion des volumes', "J'ai configuré un système de stockage sécurisé (ZFS). J'ai créé des dossiers partagés spécifiques (comme « Scan », « RH » et « Compta ») pour que chaque service puisse enregistrer et retrouver ses documents facilement."],
          ['Accès aux données', "J'ai paramétré les permissions et l'adresse IP du serveur pour qu'il soit accessible par tous les autres serveurs du réseau, assurant ainsi une centralisation efficace des données."]
        ],
        img: 'IMG/TrueNAS.png',
        cap: 'Volumes et partages sur TrueNAS'
      }
    ]
  },
  {
    id: 's2',
    color: 2,
    tag: 'Annuaire & identités',
    title: "Services d'Annuaire et Gestion des Identités (Active Directory)",
    intro: "Cette mission se concentre sur l'administration système et la gestion du parc utilisateur. (VM Proxmox)",
    banner: 'IMG/mission-annuaire.png',
    goal: "Mettre en place une architecture centralisée pour gérer les comptes des utilisateurs, sécuriser leurs postes de travail et automatiser l'accès aux ressources partagées de l'entreprise.",
    tools: ['Active Directory', 'Windows Server', 'DHCP', 'DNS', 'GPO'],
    sections: [
      {
        h: "Installation et réplication de l'Active Directory",
        points: [
          ['Création du domaine', "J'ai installé le rôle « Active Directory » sur un serveur Windows pour créer le cœur de l'annuaire. Cela me permet de gérer tous les utilisateurs et les ordinateurs depuis un seul point de contrôle."],
          ['Haute disponibilité', "Pour éviter toute panne, j'ai installé un second serveur Windows que j'ai ajouté au domaine. J'ai configuré la réplication pour que les deux serveurs possèdent exactement les mêmes informations. Si l'un des deux tombe en panne, le second prend automatiquement le relais sans interrompre le travail des utilisateurs."]
        ],
        img: 'IMG/AD.png',
        cap: 'Console Active Directory — utilisateurs et ordinateurs'
      },
      {
        h: 'Configuration des services DHCP et DNS',
        points: [
          ['Gestion des adresses IP (DHCP)', "J'ai configuré le rôle DHCP sur mes serveurs pour qu'ils distribuent automatiquement les adresses IP aux ordinateurs dès qu'ils se connectent au réseau. J'ai mis en place un système de bascule pour garantir que ce service reste toujours disponible."],
          ['Résolution de noms (DNS)', "J'ai installé le service DNS pour que les ordinateurs puissent se retrouver entre eux en utilisant des noms simples plutôt que des adresses IP complexes. Comme pour l'Active Directory, j'ai synchronisé ce service entre mes deux serveurs pour assurer la continuité du réseau."]
        ],
        img: 'IMG/DHCP_DNS.png',
        cap: 'Étendue DHCP et zone DNS'
      },
      {
        h: 'Déploiement des GPO et gestion des ressources',
        points: [
          ['Politiques de sécurité (GPO)', "J'ai créé des « GPO » pour appliquer des règles automatiques sur tous les ordinateurs : imposer un fond d'écran spécifique, limiter l'accès au panneau de configuration, au gestionnaire des tâches, au registre, aux réglages réseau et à PowerShell pour les utilisateurs simples, tout en obligeant le renouvellement régulier du mot de passe pour renforcer la sécurité."],
          ['Accès aux dossiers (lecteurs réseau) et outils', "J'ai automatisé l'affichage des lecteurs réseaux (Scan, RH, Compta) sur les sessions des utilisateurs grâce aux GPO. En complément, j'ai limité l'usage des ports USB et du Wi-Fi pour les postes fixes, bloqué l'accès au Microsoft Store et arrêté les services inutiles pour rendre les PC plus sûrs."],
          ['Installation de logiciels et verrouillage', "J'ai utilisé les GPO pour déployer automatiquement les logiciels sur tous les postes, m'évitant des installations manuelles. J'ai aussi imposé le verrouillage automatique de la session avec mot de passe après inactivité, et j'ai limité les clics droits ainsi que les changements de fond d'écran pour garder une configuration propre."]
        ],
        img: 'IMG/GPO.png',
        cap: 'Éditeur de gestion des stratégies de groupe'
      }
    ]
  },
  {
    id: 's3',
    color: 3,
    tag: 'ITSM & support',
    title: 'Gestion du Parc Informatique et Support (ITSM)',
    intro: "Cette mission montre le rôle dans la maintenance et l'organisation du SI. (VM Proxmox)",
    banner: 'IMG/mission-itsm.png',
    goal: "Mise en place d'une solution de gestion de parc et de support technique pour assurer le suivi, l'inventaire et la maintenance proactive des équipements informatiques.",
    tools: ['GLPI', 'Debian', 'LAMP', 'LDAP'],
    sections: [
      {
        h: 'Installation et configuration de GLPI',
        points: [
          ['Installation du système serveur', "J'ai préparé un serveur sous Linux pour accueillir l'application de gestion. Pour que cela fonctionne, j'ai installé et configuré ce qu'on appelle une « pile logicielle » (LAMP : L = Linux, A = Apache, M = MariaDB, P = PHP). Concrètement, cela signifie que j'ai installé le serveur Web (pour afficher les pages), la base de données (pour stocker les informations du parc) et le langage PHP (qui permet à l'application de fonctionner)."],
          ['Mise en service de GLPI', "Une fois le serveur prêt, j'ai installé GLPI dessus. J'ai ensuite configuré l'interface pour qu'elle soit prête à recevoir les inventaires des ordinateurs et les tickets d'incidents signalés par les employés."]
        ],
        img: 'IMG/GLPI.png',
        cap: 'Tableau de bord GLPI'
      },
      {
        h: "Synchronisation avec l'Active Directory",
        points: [
          ['Connexion entre les serveurs', "Pour ne pas avoir à créer manuellement chaque compte utilisateur dans GLPI, j'ai créé une passerelle sécurisée entre le serveur GLPI et l'Active Directory (qui gère déjà tous les comptes de l'entreprise)."],
          ['Automatisation', "Grâce à cette liaison, le serveur GLPI va chercher automatiquement les noms et informations des utilisateurs dans l'Active Directory. Ainsi, lorsqu'un utilisateur se connecte à GLPI pour faire une demande d'assistance, il utilise directement ses identifiants habituels du domaine."]
        ],
        img: 'IMG/GLPI_AD.png',
        cap: "Liaison LDAP entre GLPI et l'annuaire"
      }
    ]
  },
  {
    id: 's4',
    color: 4,
    tag: 'Supervision & PRA',
    title: 'Supervision, Sauvegarde et Continuité de service',
    intro: 'Cette mission démontre la capacité à maintenir le système opérationnel et sécurisé. (VM Proxmox)',
    banner: 'IMG/mission-supervision.png',
    goal: "Assurer la surveillance en temps réel de l'état de santé du parc informatique, protéger les données de l'entreprise contre toute perte accidentelle.",
    tools: ['Zabbix', 'Veeam', 'SSH'],
    sections: [
      {
        h: 'Supervision avec Zabbix',
        points: [
          ['Installation du serveur de surveillance', "J'ai mis en place le logiciel Zabbix sur un nouveau serveur Linux pour surveiller l'activité de tout le réseau. Cela permet d'être alerté immédiatement si une machine tombe en panne ou si un disque dur arrive à saturation."],
          ['Déploiement des agents', "Pour que le serveur Zabbix puisse « voir » ce qu'il se passe sur les autres machines, j'ai installé des petits programmes appelés « agents Zabbix » sur chaque serveur (Windows et Linux). Ces agents transmettent en permanence des informations au serveur principal, comme l'utilisation du processeur, de la mémoire ou l'espace de stockage disponible."]
        ],
        img: 'IMG/Zabbix.png',
        cap: 'Supervision des hôtes dans Zabbix'
      },
      {
        h: 'Sauvegarde avec Veeam',
        points: [
          ['Mise en place de la stratégie de sauvegarde', "J'ai dédié une machine virtuelle Windows spécifiquement à l'utilisation du logiciel Veeam. Ce serveur a pour rôle unique de réaliser des copies complètes et sécurisées de toutes les autres machines virtuelles de l'infrastructure."],
          ['Continuité de service', "En cas de problème grave sur le réseau ou sur un serveur (panne matérielle, erreur humaine), cette solution me permet de restaurer rapidement les serveurs et les fichiers importants à un état antérieur, évitant ainsi une interruption prolongée de l'activité."]
        ],
        img: 'IMG/Veeam.png',
        cap: 'Tâches de sauvegarde Veeam'
      },
      {
        h: 'Administration distante et sécurité (SSH)',
        points: [
          ['Accès sécurisé aux serveurs Linux', "Pour administrer mes serveurs Linux sans avoir à être physiquement devant la console, j'ai configuré un service SSH. Cela me permet de me connecter à distance de manière totalement sécurisée et chiffrée pour effectuer des commandes de maintenance ou des mises à jour depuis n'importe quel poste du réseau."]
        ],
        img: 'IMG/SSH.png',
        cap: 'Connexion SSH à un serveur Linux'
      }
    ]
  },
  {
    id: 's5',
    color: 5,
    tag: 'Web & hébergement',
    title: 'Services Web et Hébergement',
    intro: 'Installation et configuration de WordPress sur environnement Linux. (VM Proxmox)',
    banner: 'IMG/mission-web.png',
    goal: "Mettre en place un serveur Web pour héberger un site vitrine ou une plateforme collaborative, en assurant sa bonne configuration et sa disponibilité au sein du réseau local.",
    tools: ['WordPress', 'Apache', 'MariaDB', 'PHP'],
    sections: [
      {
        h: 'Installation et configuration de WordPress',
        points: [
          ["Préparation de l'environnement", "Comme pour mon serveur de gestion, j'ai installé sur une machine Linux une pile logicielle (serveur Web, base de données et langage PHP). C'est indispensable pour que le logiciel WordPress puisse « tourner » et afficher des pages web."],
          ['Installation de WordPress', "J'ai ensuite installé WordPress, qui est un outil de gestion de contenu. Cela permet de créer facilement des pages, des articles ou des fonctionnalités de site web sans avoir à tout programmer manuellement."],
          ['Configuration du site', "J'ai finalisé les réglages du site pour qu'il soit accessible sur le réseau. Cela inclut le paramétrage de la connexion entre le site web et sa base de données, ainsi que la configuration des options de base pour rendre le site fonctionnel."]
        ],
        img: 'IMG/Wordpress.png',
        cap: 'Tableau de bord WordPress'
      }
    ]
  }
];

/* ─────────────────────────────────────────────
   2. Utilitaires
   ───────────────────────────────────────────── */

var $ = function (s, r) { return (r || document).querySelector(s); };
var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var finePointer = window.matchMedia('(pointer: fine)').matches;

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
function pad(n) { return String(n).padStart(2, '0'); }
function cvar(i) { return 'var(--c' + i + ')'; }
function cfg(i) { return 'var(--c' + i + '-fg)'; }

var toastTimer;
function toast(msg) {
  var t = $('#toast');
  t.textContent = msg;
  t.classList.add('on');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () { t.classList.remove('on'); }, 2000);
}

/* ─────────────────────────────────────────────
   3. Loader + entrée du titre
   ───────────────────────────────────────────── */

function startIntro() {
  var root = document.documentElement;
  var loader = $('#loader');
  var go = function () { root.classList.add('go'); };

  if (reduced) { if (loader) loader.remove(); return; }

  root.classList.add('anim');
  // Filet de sécurité : le titre apparaît quoi qu'il arrive
  var safety = setTimeout(go, 3000);

  if (!loader) { setTimeout(go, 100); return; }

  var labels = ['Démarrage de pfSense…', 'Réplication Active Directory…', 'Montage des volumes ZFS…', 'Agents Zabbix connectés…', 'Prêt.'];
  var n = $('#ld-n'), bar = $('#ld-bar'), lab = $('#ld-label');
  var start = performance.now(), dur = 1500;

  (function tick(now) {
    var k = Math.min(1, (now - start) / dur);
    var e = 1 - Math.pow(1 - k, 2.2);
    var v = Math.round(e * 100);
    n.textContent = v;
    bar.style.width = v + '%';
    lab.textContent = labels[Math.min(labels.length - 1, Math.floor(e * labels.length))];
    if (k < 1) { requestAnimationFrame(tick); return; }
    setTimeout(function () {
      loader.classList.add('done');
      setTimeout(function () { clearTimeout(safety); go(); }, 250);
      setTimeout(function () { loader.remove(); }, 900);
    }, 180);
  })(start);
}

/* ─────────────────────────────────────────────
   4. Découpage des mots en lettres
   ───────────────────────────────────────────── */

function splitLetters() {
  var i = 0;
  $$('[data-split]').forEach(function (el) {
    var txt = el.textContent.trim();
    el.textContent = '';
    txt.split('').forEach(function (c) {
      var s = document.createElement('span');
      s.className = 'ch';
      s.textContent = c;
      s.style.setProperty('--i', i++);
      el.appendChild(s);
    });
    if (el.id === 'foot-word') i = 0;
  });
}

/* ─────────────────────────────────────────────
   5. Bandeaux
   ───────────────────────────────────────────── */

function fillBands() {
  var a = ['pfSense', 'TrueNAS', 'Active Directory', 'DHCP', 'DNS', 'GPO', 'GLPI', 'Zabbix', 'Veeam', 'SSH', 'WordPress', 'Proxmox'];
  var b = ['Réseau', 'Sécurité', 'Annuaire', 'Supervision', 'Sauvegarde', 'Support', 'Hébergement', 'Virtualisation'];
  var row = function (list) { return list.map(function (x) { return '<span>' + esc(x) + '</span>'; }).join(''); };
  $('#band-a').innerHTML = row(a) + row(a);
  $('#band-b').innerHTML = row(b) + row(b);
}

/* ─────────────────────────────────────────────
   6. La « gamme » de missions
   ───────────────────────────────────────────── */

function renderRange() {
  var el = $('#range');
  var panels = MISSIONS.map(function (m, i) {
    var firstImg = m.sections[0] && m.sections[0].img ? m.sections[0].img : m.banner;
    return '' +
      '<article class="panel" data-i="' + i + '" style="--bg:' + cvar(m.color) + ';--fg:' + cfg(m.color) + '">' +
        '<div style="position:relative;z-index:1;min-width:0">' +
          '<span class="tag">Mission ' + pad(i + 1) + ' · ' + esc(m.tag) + '</span>' +
          '<h3>' + esc(m.title) + '</h3>' +
          '<p>' + esc(m.goal) + '</p>' +
          '<div class="tools">' + m.tools.map(function (t) { return '<span>' + esc(t) + '</span>'; }).join('') + '</div>' +
          '<a class="btn" href="#m-' + m.id + '">Voir la mission' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>' +
          '</a>' +
        '</div>' +
        '<div class="shot-card"><img src="' + esc(firstImg) + '" alt="' + esc(m.sections[0] ? m.sections[0].cap : m.title) + '" loading="lazy"></div>' +
        '<span class="num" aria-hidden="true">' + pad(i + 1) + '</span>' +
      '</article>';
  }).join('');
  var dots = '<div class="range-dots" role="tablist" aria-label="Missions">' +
    MISSIONS.map(function (m, i) { return '<button aria-label="Mission ' + (i + 1) + '" data-go="' + i + '"></button>'; }).join('') +
    '</div>';
  el.innerHTML = panels;
  el.dataset.html = panels;
  el.dataset.dots = dots;
}

var pinOn = false;
function setupPin() {
  var range = $('#range');
  var want = window.innerWidth >= 900 && !reduced;
  if (want === pinOn) { if (pinOn) updatePin(); return; }
  pinOn = want;
  if (want) {
    range.classList.add('pinned');
    range.innerHTML = '<div class="pin">' + range.dataset.html + range.dataset.dots + '</div>';
    range.style.height = (MISSIONS.length * 70 + 85) + 'vh';
    $$('.range-dots button', range).forEach(function (b) {
      b.addEventListener('click', function () {
        var i = parseInt(b.dataset.go, 10);
        var top = range.getBoundingClientRect().top + window.scrollY;
        var span = range.offsetHeight - $('.pin', range).offsetHeight;
        window.scrollTo({ top: top + span * ((i + 0.5) / MISSIONS.length) - 92, behavior: 'smooth' });
      });
    });
    updatePin();
  } else {
    range.classList.remove('pinned');
    range.style.height = '';
    range.innerHTML = range.dataset.html;
    observeReveal($$('.panel', range).map(function (p) { p.classList.add('rv'); return p; }));
  }
}

function updatePin() {
  if (!pinOn) return;
  var range = $('#range');
  var pin = $('.pin', range);
  var r = range.getBoundingClientRect();
  var span = range.offsetHeight - pin.offsetHeight;
  var prog = Math.min(0.9999, Math.max(0, (92 - r.top) / Math.max(1, span)));
  var idx = Math.floor(prog * MISSIONS.length);
  $$('.panel', range).forEach(function (p, i) { p.classList.toggle('on', i === idx); });
  $$('.range-dots button', range).forEach(function (b, i) { b.classList.toggle('on', i === idx); });
}

/* ─────────────────────────────────────────────
   7. Fiche mission plein écran
   ───────────────────────────────────────────── */

var lastClick = { x: '50%', y: '50%' };
document.addEventListener('click', function (e) { lastClick = { x: e.clientX + 'px', y: e.clientY + 'px' }; }, true);

function openFiche(m) {
  var i = MISSIONS.indexOf(m);
  var f = $('#fiche');
  var prev = MISSIONS[i - 1], next = MISSIONS[i + 1];

  var steps = m.sections.map(function (s, k) {
    return '' +
      '<section class="step">' +
        '<div class="step-head"><span class="sn">' + pad(k + 1) + '</span><h2>' + esc(s.h) + '</h2></div>' +
        '<div class="step-body">' +
          '<ul class="points">' + s.points.map(function (p) { return '<li><b>' + esc(p[0]) + '</b>' + esc(p[1]) + '</li>'; }).join('') + '</ul>' +
          (s.img ? '<figure class="shot"><img src="' + esc(s.img) + '" alt="' + esc(s.cap) + '" data-zoom data-title="' + esc(s.cap) + '" loading="lazy"><figcaption>' + esc(s.cap) + ' · cliquer pour agrandir</figcaption></figure>' : '') +
        '</div>' +
      '</section>';
  }).join('');

  f.style.setProperty('--bg', cvar(m.color));
  f.style.setProperty('--fg', cfg(m.color));
  f.style.setProperty('--ox', lastClick.x);
  f.style.setProperty('--oy', lastClick.y);

  f.innerHTML = '' +
    '<div class="fiche-bar">' +
      '<button class="fbtn" data-close><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>Retour aux missions</button>' +
      '<span class="sp"></span>' +
      '<span class="tag">' + pad(i + 1) + ' / ' + pad(MISSIONS.length) + '</span>' +
    '</div>' +
    '<div class="wrap">' +
      '<div class="fiche-hero">' +
        '<span class="tag">Mission ' + pad(i + 1) + ' · ' + esc(m.tag) + '</span>' +
        '<h1 id="fiche-title">' + esc(m.title) + '</h1>' +
        '<p class="intro">' + esc(m.intro) + '</p>' +
        '<div class="fiche-banner"><img src="' + esc(m.banner) + '" alt=""></div>' +
        '<div class="goal"><span class="tag">Objectif</span><p>' + esc(m.goal) + '</p></div>' +
      '</div>' +
      steps +
      '<div class="fiche-nav">' +
        (prev ? '<a class="fbtn" href="#m-' + prev.id + '">← ' + esc(prev.tag) + '</a>' : '<span></span>') +
        (next ? '<a class="fbtn" href="#m-' + next.id + '">' + esc(next.tag) + ' →</a>' : '<button class="fbtn" data-close>Retour aux missions</button>') +
      '</div>' +
    '</div>';

  var wasOpen = !f.hidden;
  f.hidden = false;
  if (wasOpen) { f.style.animation = 'none'; void f.offsetWidth; f.style.animation = ''; }
  f.scrollTop = 0;
  document.body.style.overflow = 'hidden';
  document.title = m.title + ' — Wilhem Esnault';
  setTimeout(function () { var b = $('[data-close]', f); if (b) b.focus({ preventScroll: true }); }, 50);
}

function closeFiche(silent) {
  var f = $('#fiche');
  if (f.hidden) return;
  f.hidden = true;
  f.innerHTML = '';
  document.body.style.overflow = '';
  document.title = 'Portfolio Wilhem Esnault';
  if (!silent) {
    location.hash = 'stage';
  }
}

function route() {
  var h = (location.hash || '').replace(/^#/, '');
  var m = h.match(/^m-(s\d+)$/);
  if (m) {
    var found = MISSIONS.filter(function (x) { return x.id === m[1]; })[0];
    if (found) { openFiche(found); return; }
  }
  closeFiche(true);
}

/* ─────────────────────────────────────────────
   8. Visionneuse
   ───────────────────────────────────────────── */

function lbOpen(src, title) {
  $('#lb-img').src = src;
  $('#lb-img').alt = title || '';
  $('#lb-title').textContent = title || '';
  $('#lb-stage').classList.remove('zoomed');
  $('#lb').hidden = false;
  document.body.style.overflow = 'hidden';
  $('#lb-close').focus({ preventScroll: true });
}
function lbClose() {
  $('#lb').hidden = true;
  $('#lb-img').src = '';
  if ($('#fiche').hidden) document.body.style.overflow = '';
}

/* ─────────────────────────────────────────────
   9. Apparitions au défilement
   ───────────────────────────────────────────── */

var rvObs = null;
function observeReveal(list) {
  if (reduced || !('IntersectionObserver' in window)) return;
  if (!rvObs) {
    rvObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.classList.remove('pre');
        en.target.classList.add('in');
        rvObs.unobserve(en.target);
      });
    }, { rootMargin: '0px 0px -10% 0px' });
  }
  list.forEach(function (el) {
    // Ce qui est déjà à l'écran reste visible : on ne cache que ce qui est plus bas.
    if (el.getBoundingClientRect().top < window.innerHeight * 0.92) return;
    el.classList.add('pre');
    rvObs.observe(el);
  });
}

/* ─────────────────────────────────────────────
   10. Démarrage
   ───────────────────────────────────────────── */

document.addEventListener('DOMContentLoaded', function () {

  splitLetters();
  startIntro();
  fillBands();
  renderRange();
  setupPin();
  observeReveal($$('.rv'));
  observeReveal([$('#foot-word')]);
  route();

  window.addEventListener('hashchange', route);
  window.addEventListener('scroll', updatePin, { passive: true });
  var rz;
  window.addEventListener('resize', function () {
    clearTimeout(rz);
    rz = setTimeout(function () { setupPin(); syncNav(); }, 120);
  });

  /* Menu mobile */
  var nav = $('#nav'), burger = $('#burger');
  function syncNav() {
    if (window.innerWidth >= 900) { nav.hidden = false; burger.setAttribute('aria-expanded', 'false'); }
    else if (burger.getAttribute('aria-expanded') !== 'true') { nav.hidden = true; }
  }
  syncNav();
  burger.addEventListener('click', function () {
    var open = nav.hidden;
    nav.hidden = !open;
    burger.setAttribute('aria-expanded', String(open));
  });
  $$('a', nav).forEach(function (a) {
    a.addEventListener('click', function () {
      if (window.innerWidth < 900) { nav.hidden = true; burger.setAttribute('aria-expanded', 'false'); }
    });
  });

  /* Accordéon AP */
  $$('.ap-item').forEach(function (item) {
    var btn = $('.ap-btn', item);
    btn.addEventListener('click', function () {
      var open = item.dataset.open !== 'true';
      item.dataset.open = String(open);
      btn.setAttribute('aria-expanded', String(open));
    });
  });

  /* Clics délégués : fiche, visionneuse, copier */
  document.addEventListener('click', function (e) {
    var t = e.target;
    if (!t.closest) return;

    if (t.closest('[data-close]')) { e.preventDefault(); closeFiche(); return; }

    var z = t.closest('img[data-zoom]');
    if (z) { lbOpen(z.getAttribute('src'), z.dataset.title || z.alt); return; }

    var zs = t.closest('[data-zoom-src]');
    if (zs) { lbOpen(zs.dataset.zoomSrc, zs.dataset.title || ''); return; }

    var c = t.closest('[data-copy]');
    if (c) { copy(c.dataset.copy); return; }
  });

  $$('[data-zoom-src][role="button"]').forEach(function (el) {
    el.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); lbOpen(el.dataset.zoomSrc, el.dataset.title || ''); }
    });
  });

  $('#lb-close').addEventListener('click', lbClose);
  $('#lb-zoom').addEventListener('click', function () { $('#lb-stage').classList.toggle('zoomed'); });
  $('#lb-stage').addEventListener('click', function (e) { if (e.target === this) lbClose(); });

  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (!$('#lb').hidden) { lbClose(); return; }
    if (!$('#fiche').hidden) { closeFiche(); return; }
    if (window.innerWidth < 900 && !nav.hidden) { nav.hidden = true; burger.setAttribute('aria-expanded', 'false'); }
  });

  function copy(txt) {
    var done = function () { toast('Copié : ' + txt); };
    var fallback = function () {
      var ta = document.createElement('textarea');
      ta.value = txt;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); done(); } catch (err) { toast('Sélectionne le texte pour le copier'); }
      document.body.removeChild(ta);
    };
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(done, fallback);
      else fallback();
    } catch (err) { fallback(); }
  }

  /* Pastilles : parallaxe à la souris */
  var stickers = $$('.sticker');
  if (!reduced && finePointer && stickers.length) {
    var hero = $('.hero');
    hero.addEventListener('mousemove', function (e) {
      var r = hero.getBoundingClientRect();
      var dx = (e.clientX - r.left) / r.width - 0.5;
      var dy = (e.clientY - r.top) / r.height - 0.5;
      stickers.forEach(function (s) {
        var d = parseFloat(s.dataset.depth) || 20;
        s.style.transform = 'translate(' + (-dx * d) + 'px,' + (-dy * d) + 'px)';
      });
    });
  }

  /* Curseur */
  var cur = $('#cursor');
  if (cur && !reduced && finePointer) {
    var cx = 0, cy = 0, tx = 0, ty = 0;
    document.addEventListener('mousemove', function (e) {
      tx = e.clientX; ty = e.clientY;
      if (!cur.classList.contains('live')) { cx = tx; cy = ty; cur.classList.add('live'); }
    });
    (function follow() {
      cx += (tx - cx) * 0.25;
      cy += (ty - cy) * 0.25;
      cur.style.transform = 'translate(' + cx + 'px,' + cy + 'px)';
      requestAnimationFrame(follow);
    })();
    document.addEventListener('mouseover', function (e) {
      var hot = e.target.closest && e.target.closest('a, button, [data-zoom], [role="button"]');
      cur.classList.toggle('big', !!hot);
    });
  }
});
