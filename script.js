/* ══════════════════════════════════════════════════════════════
   Portfolio — Wilhem Esnault · BTS SIO SISR

   ▸ Pour ajouter une mission de stage : ajoute une entrée dans
     MISSIONS (avec color: 1 à 5) et sa traduction dans MISSIONS_EN.
     Le panneau, la fiche plein écran et la navigation se construisent
     tout seuls. Pour la relier au schéma, ajoute m: 'sX' à un nœud
     de NODES.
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

/* Traduction anglaise des missions (même ordre de sections que MISSIONS) */
var MISSIONS_EN = {
  s1: {
    tag: 'Network & security',
    title: 'Network and Perimeter Infrastructure',
    intro: 'This mission covers laying the foundation and security of the network. (Proxmox VM)',
    goal: 'Deploy the base network infrastructure and a centralised storage system to secure data flows and keep shared services available.',
    sections: [
      {
        h: 'Installing and configuring pfSense',
        points: [
          ['Role of the firewall', 'I installed pfSense as the main router and firewall. Its job is to filter everything entering and leaving the infrastructure to protect the internal network from outside threats.'],
          ['Network configuration', 'I configured two separate network interfaces: one for Internet access (WAN) and one for the internal network (LAN). This creates a clean separation between the outside world and the company\'s virtual machines.'],
          ['Traffic management', 'I set up the basic rules so the virtual machines can talk to each other and reach the Internet, while controlling access to keep things secure.']
        ],
        cap: 'pfSense configuration interface'
      },
      {
        h: 'Setting up the NAS with TrueNAS',
        points: [
          ['Building the storage server', 'I installed TrueNAS on a dedicated virtual machine. This server centralises all of the company\'s files to make them easier to share and back up.'],
          ['Volume management', 'I configured a secure storage system (ZFS). I created dedicated shared folders (such as "Scan", "HR" and "Accounting") so each department can save and find its documents easily.'],
          ['Data access', 'I set the permissions and the server\'s IP address so every other server on the network can reach it, giving effective centralisation of the data.']
        ],
        cap: 'Volumes and shares on TrueNAS'
      }
    ]
  },
  s2: {
    tag: 'Directory & identity',
    title: 'Directory Services and Identity Management (Active Directory)',
    intro: 'This mission focuses on system administration and managing the user base. (Proxmox VM)',
    goal: 'Build a centralised architecture to manage user accounts, secure their workstations and automate access to the company\'s shared resources.',
    sections: [
      {
        h: 'Installing and replicating Active Directory',
        points: [
          ['Creating the domain', 'I installed the Active Directory role on a Windows server to create the core of the directory. This lets me manage every user and computer from a single point of control.'],
          ['High availability', 'To avoid any outage, I installed a second Windows server and joined it to the domain. I configured replication so both servers hold exactly the same information. If one goes down, the other takes over automatically without interrupting users\' work.']
        ],
        cap: 'Active Directory console — users and computers'
      },
      {
        h: 'Configuring DHCP and DNS',
        points: [
          ['IP address management (DHCP)', 'I configured the DHCP role on my servers so they hand out IP addresses automatically as soon as computers join the network. I set up failover so the service is always available.'],
          ['Name resolution (DNS)', 'I installed DNS so computers can find each other using simple names instead of complex IP addresses. As with Active Directory, I synchronised this service between my two servers to keep the network running.']
        ],
        cap: 'DHCP scope and DNS zone'
      },
      {
        h: 'Deploying GPOs and managing resources',
        points: [
          ['Security policies (GPO)', 'I created GPOs to apply automatic rules on every computer: enforcing a specific wallpaper, restricting access to the Control Panel, Task Manager, the registry, network settings and PowerShell for standard users, and requiring regular password changes to strengthen security.'],
          ['Folder access (network drives) and tools', 'I automated the mapping of network drives (Scan, HR, Accounting) in users\' sessions with GPOs. I also restricted USB ports and Wi-Fi on desktop computers, blocked the Microsoft Store and stopped unnecessary services to make the PCs safer.'],
          ['Software deployment and lockdown', 'I used GPOs to deploy software automatically on every computer, saving manual installs. I also enforced automatic session locking with a password after inactivity, and restricted right-clicks and wallpaper changes to keep the configuration clean.']
        ],
        cap: 'Group Policy Management Editor'
      }
    ]
  },
  s3: {
    tag: 'ITSM & support',
    title: 'IT Asset Management and Support (ITSM)',
    intro: 'This mission shows the role in maintaining and organising the information system. (Proxmox VM)',
    goal: 'Set up an asset management and technical support solution to track, inventory and proactively maintain IT equipment.',
    sections: [
      {
        h: 'Installing and configuring GLPI',
        points: [
          ['Installing the server system', 'I prepared a Linux server to host the management application. To make it work, I installed and configured a software stack (LAMP: L = Linux, A = Apache, M = MariaDB, P = PHP). In practice, that means I installed the web server (to display pages), the database (to store asset information) and PHP (which runs the application).'],
          ['Bringing GLPI into service', 'Once the server was ready, I installed GLPI on it. I then configured the interface so it is ready to receive computer inventories and incident tickets reported by employees.']
        ],
        cap: 'GLPI dashboard'
      },
      {
        h: 'Syncing with Active Directory',
        points: [
          ['Connecting the servers', 'So I wouldn\'t have to create every user account in GLPI by hand, I set up a secure link between the GLPI server and Active Directory (which already manages all of the company\'s accounts).'],
          ['Automation', 'Thanks to this link, GLPI automatically pulls user names and details from Active Directory. So when a user logs in to GLPI to request help, they use their usual domain credentials.']
        ],
        cap: 'LDAP link between GLPI and the directory'
      }
    ]
  },
  s4: {
    tag: 'Monitoring & DR',
    title: 'Monitoring, Backup and Business Continuity',
    intro: 'This mission shows the ability to keep the system running and secure. (Proxmox VM)',
    goal: 'Monitor the health of the IT estate in real time and protect the company\'s data against accidental loss.',
    sections: [
      {
        h: 'Monitoring with Zabbix',
        points: [
          ['Installing the monitoring server', 'I set up Zabbix on a new Linux server to monitor activity across the whole network. It sends an alert immediately if a machine goes down or a hard drive is about to fill up.'],
          ['Deploying the agents', 'So the Zabbix server can "see" what\'s happening on the other machines, I installed small programs called Zabbix agents on every server (Windows and Linux). These agents constantly send information to the main server, such as CPU and memory usage and free storage space.']
        ],
        cap: 'Host monitoring in Zabbix'
      },
      {
        h: 'Backup with Veeam',
        points: [
          ['Setting up the backup strategy', 'I dedicated a Windows virtual machine to running Veeam. Its only job is to make full, secure copies of every other virtual machine in the infrastructure.'],
          ['Business continuity', 'If something serious happens on the network or a server (hardware failure, human error), this solution lets me quickly restore servers and important files to an earlier state, avoiding a long interruption to the business.']
        ],
        cap: 'Veeam backup jobs'
      },
      {
        h: 'Remote administration and security (SSH)',
        points: [
          ['Secure access to Linux servers', 'To administer my Linux servers without sitting at the console, I configured SSH. It lets me connect remotely in a fully secure, encrypted way to run maintenance commands or updates from any computer on the network.']
        ],
        cap: 'SSH connection to a Linux server'
      }
    ]
  },
  s5: {
    tag: 'Web & hosting',
    title: 'Web Services and Hosting',
    intro: 'Installing and configuring WordPress on a Linux environment. (Proxmox VM)',
    goal: 'Set up a web server to host a showcase site or a collaborative platform, making sure it is properly configured and available on the local network.',
    sections: [
      {
        h: 'Installing and configuring WordPress',
        points: [
          ['Preparing the environment', 'As with my management server, I installed a software stack (web server, database and PHP) on a Linux machine. It\'s essential for WordPress to run and display web pages.'],
          ['Installing WordPress', 'I then installed WordPress, a content management system. It makes it easy to create pages, posts or website features without programming everything by hand.'],
          ['Configuring the site', 'I finished the site\'s settings so it is reachable on the network. That includes setting up the connection between the website and its database, and configuring the basic options to make the site work.']
        ],
        cap: 'WordPress dashboard'
      }
    ]
  }
};

/* ─────────────────────────────────────────────
   2. Textes de l'interface (FR / EN)
   ───────────────────────────────────────────── */

var UI = {
  fr: {
    seeMission: 'Voir la mission', mission: 'Mission', back: 'Retour aux missions', goal: 'Objectif',
    enlarge: 'cliquer pour agrandir', copied: 'Copié : ', selectCopy: 'Sélectionne le texte pour le copier',
    stgOn: "Ah non, ça c'était mon premier jour.", stgOff: 'Bon… je me suis amélioré depuis.',
    nightOn: 'Courant coupé. Mode nuit activé.', nightOff: 'Courant rétabli.',
    cutPower: 'Couper le courant (mode nuit)', restorePower: 'Rétablir le courant (mode jour)',
    langBtn: 'EN', langLabel: 'Switch to English',
    openMission: 'Ouvrir la mission',
    pingBtn: 'Me pinger', pingAgain: 'Relancer le ping',
    ping0: 'PING wilhem.local (10.0.0.42) 56(84) octets de données.',
    pingReply: function (i, ms) { return '64 octets de wilhem.local : icmp_seq=' + i + ' ttl=64 temps=' + ms + ' ms'; },
    pingStats: '--- statistiques ping wilhem.local ---',
    pingSum: '4 paquets transmis, 4 reçus, 0 % de perte.',
    pingEnd: 'Wilhem répond. Ses coordonnées sont juste en dessous.',
    crashTitle: 'SERVICE INDISPONIBLE', crashSub: 'srv-portfolio · HTTP 503 · le site ne répond plus',
    alertProb: 'Zabbix · Problème · Gravité haute',
    alertDown: function (s) { return 'srv-portfolio est injoignable depuis ' + s + ' s.'; },
    restTitle: 'Veeam · Restauration de la VM srv-portfolio',
    restSteps: ['Recherche du dernier point de restauration…', 'Montage du point de restauration…', 'Copie des disques…', 'Démarrage de la VM…', 'Vérification des services…'],
    okTitle: 'SERVICE RÉTABLI',
    alertRes: 'Zabbix · Résolu',
    alertUp: function (s) { return "srv-portfolio répond de nouveau. Durée de l'incident : " + s + ' s.'; },
    crashDone: "PRA validé. C'est exactement ma mission 4.",
    nodes: { wan: 'Internet', fw: 'Pare-feu', lan: 'Réseau interne', pc: 'Clients', ad1: 'Contrôleur 1', ad2: 'Contrôleur 2', nas: 'Stockage ZFS', glpi: 'Parc & tickets', web: 'Site web', mon: 'Supervision', bkp: 'Sauvegarde' },
    pcLabel: 'Postes'
  },
  en: {
    seeMission: 'See the mission', mission: 'Mission', back: 'Back to missions', goal: 'Goal',
    enlarge: 'click to enlarge', copied: 'Copied: ', selectCopy: 'Select the text to copy it',
    stgOn: 'Oh no, that was my first day.', stgOff: "Okay… I've improved since then.",
    nightOn: 'Power cut. Night mode on.', nightOff: 'Power restored.',
    cutPower: 'Cut the power (night mode)', restorePower: 'Restore power (day mode)',
    langBtn: 'FR', langLabel: 'Passer en français',
    openMission: 'Open the mission',
    pingBtn: 'Ping me', pingAgain: 'Ping again',
    ping0: 'PING wilhem.local (10.0.0.42) 56(84) bytes of data.',
    pingReply: function (i, ms) { return '64 bytes from wilhem.local: icmp_seq=' + i + ' ttl=64 time=' + ms + ' ms'; },
    pingStats: '--- wilhem.local ping statistics ---',
    pingSum: '4 packets transmitted, 4 received, 0% packet loss.',
    pingEnd: 'Wilhem is up. His contact details are right below.',
    crashTitle: 'SERVICE DOWN', crashSub: 'srv-portfolio · HTTP 503 · the site is not responding',
    alertProb: 'Zabbix · Problem · High severity',
    alertDown: function (s) { return 'srv-portfolio has been unreachable for ' + s + ' s.'; },
    restTitle: 'Veeam · Restoring VM srv-portfolio',
    restSteps: ['Finding the latest restore point…', 'Mounting the restore point…', 'Copying disks…', 'Starting the VM…', 'Checking services…'],
    okTitle: 'SERVICE RESTORED',
    alertRes: 'Zabbix · Resolved',
    alertUp: function (s) { return 'srv-portfolio is responding again. Incident duration: ' + s + ' s.'; },
    crashDone: 'Disaster recovery confirmed. That is exactly my mission 4.',
    nodes: { wan: 'Internet', fw: 'Firewall', lan: 'Internal network', pc: 'Clients', ad1: 'Controller 1', ad2: 'Controller 2', nas: 'ZFS storage', glpi: 'Assets & tickets', web: 'Website', mon: 'Monitoring', bkp: 'Backup' },
    pcLabel: 'Clients'
  }
};

var lang = 'fr';
function t(k) { return UI[lang][k]; }

/* Mission dans la langue affichée */
function loc(m) {
  var e = MISSIONS_EN[m.id];
  if (lang !== 'en' || !e) return m;
  return {
    id: m.id, color: m.color, banner: m.banner, tools: m.tools,
    tag: e.tag, title: e.title, intro: e.intro, goal: e.goal,
    sections: m.sections.map(function (s, k) {
      var es = e.sections[k] || {};
      return { h: es.h || s.h, points: es.points || s.points, img: s.img, cap: es.cap || s.cap };
    })
  };
}

/* ─────────────────────────────────────────────
   3. Utilitaires
   ───────────────────────────────────────────── */

var $ = function (s, r) { return (r || document).querySelector(s); };
var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var finePointer = window.matchMedia('(pointer: fine)').matches;
var SVGNS = 'http://www.w3.org/2000/svg';

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
function pad(n) { return String(n).padStart(2, '0'); }
function cvar(i) { return 'var(--c' + i + ')'; }
function cfg(i) { return 'var(--c' + i + '-fg)'; }
function store(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* stockage indisponible */ } }
function load(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }

var toastTimer;
function toast(msg) {
  var el = $('#toast');
  el.textContent = msg;
  el.classList.add('on');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () { el.classList.remove('on'); }, 2600);
}

/* ─────────────────────────────────────────────
   4. Loader façon démarrage de serveur
   ───────────────────────────────────────────── */

function startIntro() {
  var root = document.documentElement;
  var loader = $('#loader');
  var go = function () { root.classList.add('go'); };

  if (reduced) { if (loader) loader.remove(); return; }

  root.classList.add('anim');
  var safety = setTimeout(go, 3000);
  if (!loader) { setTimeout(go, 100); return; }

  var lines = [
    'Started Proxmox VE hypervisor.',
    'Started pfSense firewall (WAN / LAN).',
    'Mounted TrueNAS ZFS pool.',
    'Started Active Directory (AD-01, AD-02).',
    'Started DHCP and DNS services.',
    'Applied group policies (GPO).',
    'Started GLPI service desk.',
    'Started Zabbix agents.',
    'Started Veeam backup job.',
    'Started WordPress.'
  ];
  var box = $('#ld-lines'), bar = $('#ld-bar');
  var i = 0;
  var step = setInterval(function () {
    var d = document.createElement('div');
    if (i < lines.length) {
      d.innerHTML = '<span class="ok">[  OK  ]</span> ' + esc(lines[i]);
    } else {
      d.className = 'end';
      d.textContent = '         Reached target portfolio.wilhem';
    }
    box.appendChild(d);
    i++;
    bar.style.width = Math.min(100, Math.round(i / (lines.length + 1) * 100)) + '%';
    if (i > lines.length) {
      clearInterval(step);
      setTimeout(function () {
        loader.classList.add('done');
        setTimeout(function () { clearTimeout(safety); go(); }, 250);
        setTimeout(function () { loader.remove(); }, 900);
      }, 260);
    }
  }, 110);
}

/* ─────────────────────────────────────────────
   5. Découpage des mots en lettres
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
   6. Bandeaux
   ───────────────────────────────────────────── */

function fillBands() {
  var a = ['pfSense', 'TrueNAS', 'Active Directory', 'DHCP', 'DNS', 'GPO', 'GLPI', 'Zabbix', 'Veeam', 'SSH', 'WordPress', 'Proxmox'];
  var b = lang === 'en'
    ? ['Networks', 'Security', 'Directory', 'Monitoring', 'Backup', 'Support', 'Hosting', 'Virtualisation']
    : ['Réseau', 'Sécurité', 'Annuaire', 'Supervision', 'Sauvegarde', 'Support', 'Hébergement', 'Virtualisation'];
  var row = function (list) { return list.map(function (x) { return '<span>' + esc(x) + '</span>'; }).join(''); };
  $('#band-a').innerHTML = row(a) + row(a);
  $('#band-b').innerHTML = row(b) + row(b);
}

/* ─────────────────────────────────────────────
   7. La « gamme » de missions
   ───────────────────────────────────────────── */

function renderRange() {
  var el = $('#range');
  var panels = MISSIONS.map(function (m0, i) {
    var m = loc(m0);
    var firstImg = m.sections[0] && m.sections[0].img ? m.sections[0].img : m.banner;
    return '' +
      '<article class="panel" data-i="' + i + '" style="--bg:' + cvar(m.color) + ';--fg:' + cfg(m.color) + '">' +
        '<div style="position:relative;z-index:1;min-width:0">' +
          '<span class="tag">' + t('mission') + ' ' + pad(i + 1) + ' · ' + esc(m.tag) + '</span>' +
          '<h3>' + esc(m.title) + '</h3>' +
          '<p>' + esc(m.goal) + '</p>' +
          '<div class="tools">' + m.tools.map(function (x) { return '<span>' + esc(x) + '</span>'; }).join('') + '</div>' +
          '<a class="btn" href="#m-' + m.id + '">' + t('seeMission') +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>' +
          '</a>' +
        '</div>' +
        '<div class="shot-card"><img src="' + esc(firstImg) + '" alt="' + esc(m.sections[0] ? m.sections[0].cap : m.title) + '" loading="lazy"></div>' +
        '<span class="num" aria-hidden="true">' + pad(i + 1) + '</span>' +
      '</article>';
  }).join('');
  var dots = '<div class="range-dots" role="tablist" aria-label="Missions">' +
    MISSIONS.map(function (m, i) { return '<button aria-label="' + t('mission') + ' ' + (i + 1) + '" data-go="' + i + '"></button>'; }).join('') +
    '</div>';
  el.dataset.html = panels;
  el.dataset.dots = dots;
  if (!el.classList.contains('pinned')) el.innerHTML = panels;
}

var pinOn = false;
function setupPin(force) {
  var range = $('#range');
  var want = window.innerWidth >= 900 && !reduced;
  if (want === pinOn && !force) { if (pinOn) updatePin(); return; }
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
    if (!force) observeReveal($$('.panel', range).map(function (p) { p.classList.add('rv'); return p; }));
  }
}

function updatePin() {
  if (!pinOn) return;
  var range = $('#range');
  var pin = $('.pin', range);
  if (!pin) return;
  var r = range.getBoundingClientRect();
  var span = range.offsetHeight - pin.offsetHeight;
  var prog = Math.min(0.9999, Math.max(0, (92 - r.top) / Math.max(1, span)));
  var idx = Math.floor(prog * MISSIONS.length);
  $$('.panel', range).forEach(function (p, i) { p.classList.toggle('on', i === idx); });
  $$('.range-dots button', range).forEach(function (b, i) { b.classList.toggle('on', i === idx); });
}

/* ─────────────────────────────────────────────
   8. Schéma de l'infra cliquable
   ───────────────────────────────────────────── */

var NODES = [
  { id: 'wan',  x: 85,  y: 225, l: 'WAN' },
  { id: 'fw',   x: 255, y: 225, l: 'pfSense',   m: 's1', c: 1 },
  { id: 'lan',  x: 430, y: 225, l: 'LAN' },
  { id: 'pc',   x: 430, y: 390, l: null },
  { id: 'ad1',  x: 645, y: 55,  l: 'AD-01',     m: 's2', c: 2 },
  { id: 'ad2',  x: 645, y: 140, l: 'AD-02',     m: 's2', c: 2 },
  { id: 'nas',  x: 645, y: 225, l: 'TrueNAS',   m: 's1', c: 1 },
  { id: 'glpi', x: 645, y: 310, l: 'GLPI',      m: 's3', c: 3 },
  { id: 'web',  x: 645, y: 395, l: 'WordPress', m: 's5', c: 5 },
  { id: 'mon',  x: 880, y: 120, l: 'Zabbix',    m: 's4', c: 4 },
  { id: 'bkp',  x: 880, y: 330, l: 'Veeam',     m: 's4', c: 4 }
];
var EDGES = [
  ['wan', 'fw', 'link'], ['fw', 'lan', 'link'],
  ['lan', 'ad1', 'link'], ['lan', 'ad2', 'link'], ['lan', 'nas', 'link'], ['lan', 'glpi', 'link'], ['lan', 'web', 'link'], ['lan', 'pc', 'link'],
  ['ad1', 'ad2', 'repl'],
  ['mon', 'ad1', 'mon'], ['mon', 'nas', 'mon'], ['mon', 'glpi', 'mon'],
  ['bkp', 'nas', 'bkp'], ['bkp', 'ad2', 'bkp']
];
var NW = 150, NH = 58;
var infraRaf = null, packets = [];

function nodeById(id) { return NODES.filter(function (n) { return n.id === id; })[0]; }

function renderInfra() {
  var svg = $('#infra');
  if (!svg) return;
  svg.innerHTML = '';
  var gEdges = document.createElementNS(SVGNS, 'g');
  var gPk = document.createElementNS(SVGNS, 'g');
  var gNodes = document.createElementNS(SVGNS, 'g');
  svg.appendChild(gEdges); svg.appendChild(gPk); svg.appendChild(gNodes);
  gPk.id = 'infra-pk';

  EDGES.forEach(function (e, i) {
    var A = nodeById(e[0]), B = nodeById(e[1]);
    var ln = document.createElementNS(SVGNS, 'line');
    ln.setAttribute('x1', A.x); ln.setAttribute('y1', A.y);
    ln.setAttribute('x2', B.x); ln.setAttribute('y2', B.y);
    ln.setAttribute('class', 'edge ' + e[2]);
    ln.dataset.a = e[0]; ln.dataset.b = e[1]; ln.dataset.i = i;
    gEdges.appendChild(ln);
  });

  NODES.forEach(function (n) {
    var g = document.createElementNS(SVGNS, 'g');
    g.setAttribute('class', 'node' + (n.m ? ' go' : ''));
    g.dataset.id = n.id;
    var fill = n.c ? 'var(--c' + n.c + ')' : 'var(--paper)';
    var ink = n.c ? 'var(--c' + n.c + '-fg)' : 'var(--ink)';
    var rect = document.createElementNS(SVGNS, 'rect');
    rect.setAttribute('class', 'bx');
    rect.setAttribute('x', n.x - NW / 2); rect.setAttribute('y', n.y - NH / 2);
    rect.setAttribute('width', NW); rect.setAttribute('height', NH);
    rect.setAttribute('rx', 16);
    rect.style.fill = fill;
    var label = document.createElementNS(SVGNS, 'text');
    label.setAttribute('class', 'lb');
    label.setAttribute('x', n.x); label.setAttribute('y', n.y - 2);
    label.setAttribute('text-anchor', 'middle');
    label.style.fill = ink;
    label.textContent = n.l || t('pcLabel');
    var sub = document.createElementNS(SVGNS, 'text');
    sub.setAttribute('class', 'sb');
    sub.setAttribute('x', n.x); sub.setAttribute('y', n.y + 16);
    sub.setAttribute('text-anchor', 'middle');
    sub.style.fill = ink;
    sub.style.opacity = 0.8;
    sub.textContent = t('nodes')[n.id];
    g.appendChild(rect); g.appendChild(label); g.appendChild(sub);

    if (n.m) {
      var m = loc(MISSIONS.filter(function (x) { return x.id === n.m; })[0]);
      g.setAttribute('tabindex', '0');
      g.setAttribute('role', 'link');
      g.setAttribute('aria-label', t('openMission') + ' : ' + m.title);
      var tip = document.createElementNS(SVGNS, 'title');
      tip.textContent = t('openMission') + ' : ' + m.title;
      g.appendChild(tip);
      g.addEventListener('click', function () { location.hash = 'm-' + n.m; });
      g.addEventListener('keydown', function (ev) {
        if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); location.hash = 'm-' + n.m; }
      });
    }
    g.addEventListener('mouseenter', function () { hotEdges(n.id, true); });
    g.addEventListener('mouseleave', function () { hotEdges(n.id, false); });
    g.addEventListener('focus', function () { hotEdges(n.id, true); });
    g.addEventListener('blur', function () { hotEdges(n.id, false); });
    gNodes.appendChild(g);
  });
  packets = [];
}

function hotEdges(id, on) {
  $$('#infra .edge').forEach(function (l) {
    if (l.dataset.a === id || l.dataset.b === id) l.classList.toggle('hot', on);
  });
}

function infraLoop() {
  var gPk = $('#infra-pk');
  if (!gPk) { infraRaf = null; return; }
  if (packets.length < 8 && Math.random() < 0.08) {
    var ei = Math.floor(Math.random() * EDGES.length);
    var c = document.createElementNS(SVGNS, 'circle');
    c.setAttribute('r', 5.5);
    c.setAttribute('class', 'pk');
    gPk.appendChild(c);
    var forward = EDGES[ei][2] === 'link' ? Math.random() < 0.7 : Math.random() < 0.5;
    packets.push({ e: ei, t: 0, v: 0.006 + Math.random() * 0.008, el: c, fwd: forward });
  }
  for (var i = packets.length - 1; i >= 0; i--) {
    var p = packets[i];
    p.t += p.v;
    if (p.t >= 1) { p.el.remove(); packets.splice(i, 1); continue; }
    var A = nodeById(EDGES[p.e][0]), B = nodeById(EDGES[p.e][1]);
    var k = p.fwd ? p.t : 1 - p.t;
    p.el.setAttribute('cx', A.x + (B.x - A.x) * k);
    p.el.setAttribute('cy', A.y + (B.y - A.y) * k);
    p.el.style.opacity = Math.min(1, Math.sin(p.t * Math.PI) * 2);
  }
  infraRaf = requestAnimationFrame(infraLoop);
}

function startInfraAnim() {
  if (reduced || !('IntersectionObserver' in window)) return;
  new IntersectionObserver(function (es) {
    es.forEach(function (en) {
      if (en.isIntersecting && !infraRaf) infraRaf = requestAnimationFrame(infraLoop);
      else if (!en.isIntersecting && infraRaf) { cancelAnimationFrame(infraRaf); infraRaf = null; }
    });
  }, { threshold: 0.05 }).observe($('#infra'));
}

/* ─────────────────────────────────────────────
   9. Fiche mission plein écran
   ───────────────────────────────────────────── */

var lastClick = { x: '50%', y: '50%' };
document.addEventListener('click', function (e) { lastClick = { x: e.clientX + 'px', y: e.clientY + 'px' }; }, true);

var openId = null;
function openFiche(m0, keepScroll) {
  var i = MISSIONS.indexOf(m0);
  var m = loc(m0);
  var f = $('#fiche');
  var prev = MISSIONS[i - 1] ? loc(MISSIONS[i - 1]) : null;
  var next = MISSIONS[i + 1] ? loc(MISSIONS[i + 1]) : null;

  var steps = m.sections.map(function (s, k) {
    return '' +
      '<section class="step">' +
        '<div class="step-head"><span class="sn">' + pad(k + 1) + '</span><h2>' + esc(s.h) + '</h2></div>' +
        '<div class="step-body">' +
          '<ul class="points">' + s.points.map(function (p) { return '<li><b>' + esc(p[0]) + '</b>' + esc(p[1]) + '</li>'; }).join('') + '</ul>' +
          (s.img ? '<figure class="shot"><img src="' + esc(s.img) + '" alt="' + esc(s.cap) + '" data-zoom data-title="' + esc(s.cap) + '" loading="lazy"><figcaption>' + esc(s.cap) + ' · ' + t('enlarge') + '</figcaption></figure>' : '') +
        '</div>' +
      '</section>';
  }).join('');

  f.style.setProperty('--bg', cvar(m.color));
  f.style.setProperty('--fg', cfg(m.color));
  f.style.setProperty('--ox', lastClick.x);
  f.style.setProperty('--oy', lastClick.y);

  var scroll = f.scrollTop;
  f.innerHTML = '' +
    '<div class="fiche-bar">' +
      '<button class="fbtn" data-close><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>' + t('back') + '</button>' +
      '<span class="sp"></span>' +
      '<span class="tag">' + pad(i + 1) + ' / ' + pad(MISSIONS.length) + '</span>' +
    '</div>' +
    '<div class="wrap">' +
      '<div class="fiche-hero">' +
        '<span class="tag">' + t('mission') + ' ' + pad(i + 1) + ' · ' + esc(m.tag) + '</span>' +
        '<h1 id="fiche-title">' + esc(m.title) + '</h1>' +
        '<p class="intro">' + esc(m.intro) + '</p>' +
        '<div class="fiche-banner"><img src="' + esc(m.banner) + '" alt=""></div>' +
        '<div class="goal"><span class="tag">' + t('goal') + '</span><p>' + esc(m.goal) + '</p></div>' +
      '</div>' +
      steps +
      '<div class="fiche-nav">' +
        (prev ? '<a class="fbtn" href="#m-' + prev.id + '">← ' + esc(prev.tag) + '</a>' : '<span></span>') +
        (next ? '<a class="fbtn" href="#m-' + next.id + '">' + esc(next.tag) + ' →</a>' : '<button class="fbtn" data-close>' + t('back') + '</button>') +
      '</div>' +
    '</div>';

  if (keepScroll) { f.scrollTop = scroll; return; }
  var wasOpen = !f.hidden;
  f.hidden = false;
  openId = m.id;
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
  openId = null;
  document.body.style.overflow = '';
  document.title = 'Portfolio Wilhem Esnault';
  if (!silent) location.hash = 'stage';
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
   10. Visionneuse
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
   11. Panne simulée + restauration
   ───────────────────────────────────────────── */

var crashTimers = [], crashing = false;
function later(fn, ms) { crashTimers.push(setTimeout(fn, ms)); }

function crash() {
  if (crashing) return;
  crashing = true;
  var root = document.documentElement;
  var btn = $('#big-red');
  btn.disabled = true;
  root.classList.add('crash');

  later(function () {
    root.classList.remove('crash');
    var ov = $('#crash-ov');
    var big = $('#crash-big'), alertBox = $('#crash-alert');
    big.className = 'crash-big err';
    big.textContent = '✕ ' + t('crashTitle');
    $('#crash-sub').textContent = t('crashSub');
    alertBox.className = 'alert';
    var secs = 0;
    var showAlert = function () { alertBox.innerHTML = '<b>' + esc(t('alertProb')) + '</b>' + esc(t('alertDown')(secs)); };
    showAlert();
    $('#crash-restore').hidden = true;
    $('#crash-rbar').style.width = '0%';
    ov.hidden = false;
    document.body.style.overflow = 'hidden';
    $('#crash-skip').focus({ preventScroll: true });

    var tick = setInterval(function () { secs++; showAlert(); }, 1000);
    crashTimers.push({ interval: tick });

    later(function () {
      $('#crash-restore').hidden = false;
      $('#crash-rtitle').textContent = t('restTitle');
      var steps = t('restSteps');
      var n = 0;
      var prog = setInterval(function () {
        n++;
        var pct = Math.min(100, n * 4);
        $('#crash-rbar').style.width = pct + '%';
        $('#crash-rstep').textContent = steps[Math.min(steps.length - 1, Math.floor(pct / 100 * steps.length))];
        if (pct >= 100) clearInterval(prog);
      }, 90);
      crashTimers.push({ interval: prog });
    }, 1700);

    later(function () {
      clearInterval(tick);
      secs = Math.max(secs, 4);
      big.className = 'crash-big ok';
      big.textContent = '✓ ' + t('okTitle');
      $('#crash-sub').textContent = 'srv-portfolio · HTTP 200';
      alertBox.className = 'alert res';
      alertBox.innerHTML = '<b>' + esc(t('alertRes')) + '</b>' + esc(t('alertUp')(secs + 1));
    }, 4300);

    later(function () { endCrash(true); }, 6000);
  }, reduced ? 200 : 900);
}

function endCrash(showToast) {
  crashTimers.forEach(function (x) {
    if (x && x.interval) clearInterval(x.interval); else clearTimeout(x);
  });
  crashTimers = [];
  document.documentElement.classList.remove('crash');
  var ov = $('#crash-ov');
  var wasOpen = !ov.hidden;
  ov.hidden = true;
  if ($('#fiche').hidden && $('#lb').hidden) document.body.style.overflow = '';
  var btn = $('#big-red');
  btn.disabled = false;
  crashing = false;
  if (wasOpen) btn.focus({ preventScroll: true });
  if (showToast) toast(t('crashDone'));
}

/* ─────────────────────────────────────────────
   12. Ping
   ───────────────────────────────────────────── */

var pinging = false;
function ping() {
  if (pinging) return;
  pinging = true;
  var btn = $('#ping-btn'), out = $('#ping-out'), rows = $('#contact-rows');
  btn.disabled = true;
  out.hidden = false;
  out.innerHTML = '';
  rows.classList.remove('flash');
  var lines = [esc(t('ping0'))];
  for (var i = 1; i <= 4; i++) lines.push(esc(t('pingReply')(i, 1 + Math.floor(Math.random() * 3))));
  lines.push('', esc(t('pingStats')), esc(t('pingSum')), '<span class="ok">' + esc(t('pingEnd')) + '</span>');
  var k = 0;
  var add = function () {
    out.innerHTML += (k ? '\n' : '') + lines[k];
    k++;
    if (k < lines.length) { setTimeout(add, reduced ? 0 : (k <= 5 ? 420 : 160)); return; }
    void rows.offsetWidth;
    rows.classList.add('flash');
    btn.disabled = false;
    $('#ping-label').textContent = t('pingAgain');
    pinging = false;
  };
  add();
}

/* ─────────────────────────────────────────────
   13. Disjoncteur, langue, mode stagiaire
   ───────────────────────────────────────────── */

function setNight(on, silent) {
  document.documentElement.classList.toggle('nuit', on);
  var b = $('#breaker');
  b.setAttribute('aria-pressed', String(on));
  b.title = on ? t('restorePower') : t('cutPower');
  b.setAttribute('aria-label', b.title);
  store('wilhem-nuit', on ? '1' : '0');
  if (!silent) toast(on ? t('nightOn') : t('nightOff'));
}

function setLang(l, silent) {
  lang = l === 'en' ? 'en' : 'fr';
  document.documentElement.lang = lang;
  $$('[data-en]').forEach(function (el) {
    if (el.dataset.fr === undefined) el.dataset.fr = el.innerHTML;
    el.innerHTML = lang === 'en' ? el.dataset.en : el.dataset.fr;
  });
  var lb = $('#lang');
  lb.textContent = t('langBtn');
  lb.setAttribute('aria-label', t('langLabel'));
  setNight(document.documentElement.classList.contains('nuit'), true);
  var pl = $('#ping-label');
  if (pl && !$('#ping-out').hidden) pl.textContent = t('pingAgain');
  store('wilhem-lang', lang);
  if (silent) return;
  fillBands();
  renderRange();
  setupPin(true);
  renderInfra();
  if (openId) {
    var m = MISSIONS.filter(function (x) { return x.id === openId; })[0];
    if (m) openFiche(m, true);
  }
}

var logoClicks = [], stgTimer = null;
function logoClick() {
  var now = Date.now();
  logoClicks = logoClicks.filter(function (x) { return now - x < 2200; });
  logoClicks.push(now);
  if (logoClicks.length < 5) return;
  logoClicks = [];
  var root = document.documentElement;
  if (root.classList.contains('stagiaire')) return;
  root.classList.add('stagiaire');
  toast(t('stgOn'));
  clearTimeout(stgTimer);
  stgTimer = setTimeout(function () {
    root.classList.remove('stagiaire');
    toast(t('stgOff'));
  }, 7000);
}

/* ─────────────────────────────────────────────
   14. Apparitions au défilement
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
    if (!el || el.getBoundingClientRect().top < window.innerHeight * 0.92) return;
    el.classList.add('pre');
    rvObs.observe(el);
  });
}

/* ─────────────────────────────────────────────
   15. Démarrage
   ───────────────────────────────────────────── */

document.addEventListener('DOMContentLoaded', function () {

  if (load('wilhem-lang') === 'en') setLang('en', true);
  setNight(document.documentElement.classList.contains('nuit'), true);

  splitLetters();
  startIntro();
  fillBands();
  renderRange();
  setupPin();
  renderInfra();
  startInfraAnim();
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

  /* Nouveautés */
  $('#breaker').addEventListener('click', function () { setNight(!document.documentElement.classList.contains('nuit')); });
  $('#lang').addEventListener('click', function () { setLang(lang === 'fr' ? 'en' : 'fr'); });
  $('#logo').addEventListener('click', logoClick);
  $('#big-red').addEventListener('click', crash);
  $('#crash-skip').addEventListener('click', function () { endCrash(true); });
  $('#ping-btn').addEventListener('click', ping);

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
    var tg = e.target;
    if (!tg.closest) return;
    if (tg.closest('[data-close]')) { e.preventDefault(); closeFiche(); return; }
    var z = tg.closest('img[data-zoom]');
    if (z) { lbOpen(z.getAttribute('src'), z.dataset.title || z.alt); return; }
    var zs = tg.closest('[data-zoom-src]');
    if (zs) { lbOpen(zs.dataset.zoomSrc, zs.dataset.title || ''); return; }
    var c = tg.closest('[data-copy]');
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
    if (!$('#crash-ov').hidden || crashing) { endCrash(true); return; }
    if (!$('#lb').hidden) { lbClose(); return; }
    if (!$('#fiche').hidden) { closeFiche(); return; }
    if (window.innerWidth < 900 && !nav.hidden) { nav.hidden = true; burger.setAttribute('aria-expanded', 'false'); }
  });

  function copy(txt) {
    var done = function () { toast(t('copied') + txt); };
    var fallback = function () {
      var ta = document.createElement('textarea');
      ta.value = txt;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); done(); } catch (err) { toast(t('selectCopy')); }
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
      var hot = e.target.closest && e.target.closest('a, button, [data-zoom], [role="button"], [role="link"]');
      cur.classList.toggle('big', !!hot);
    });
  }
});
