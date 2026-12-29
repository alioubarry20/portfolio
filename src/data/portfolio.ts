export type ProjectCategory =
  | 'Réseaux & Infra'
  | 'Cybersécurité'
  | 'Systèmes'
  | 'Développement & IT';

export interface ProjectImage {
  src: string;
  caption: string;
}

export interface Project {
  id: string;
  index: string;
  title: string;
  shortTitle: string;
  category: ProjectCategory;
  period: string;
  context: string;
  summary: string;
  description: string;
  highlights: string[];
  stack: string[];
  githubUrl?: string;
  images: ProjectImage[];
  featured?: boolean;
}

export interface SkillGroup {
  id: string;
  title: string;
  subtitle: string;
  accent: 'sky' | 'emerald' | 'indigo' | 'amber';
  items: string[];
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  date: string;
  badgeUrl: string;
  imageUrl: string;
  category: string;
}

export interface TechEvent {
  id: string;
  title: string;
  location: string;
  role: string;
  description: string;
  tags: string[];
}

export interface TimelineItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  type: 'experience' | 'education';
  details: string[];
}

export const PROFILE = {
  fullName: 'Mamadou Aliou Barry',
  shortName: 'Aliou Barry',
  initials: 'AB',
  location: 'Dakar, Ouakam · Sénégal',
  coordinates: "14°43'N · 17°28'W · DAKAR, SN",
  headline: 'Étudiant en L3 Informatique — Réseaux, Systèmes & Sécurité',
  subHeadline: 'Administration Réseaux & Systèmes · Cybersécurité Défensive (Blue Team)',
  availability: 'Disponible · Stage Réseaux, Systèmes & Cybersécurité',
  email: 'm.alioubarry221@gmail.com',
  githubUrl: 'https://github.com/alioubarry20',
  githubHandle: 'alioubarry20',
  linkedinUrl: 'https://www.linkedin.com/in/mamadou-aliou-barry-514099366',
  credlyUrl: 'https://www.credly.com/users/mamadou-aliou-barry.1f5cbe45',
  photoUrl: './assets/photo-lab.jpg',
  cvUrl: './assets/CV-Mamadou-Aliou-Barry.pdf',
  cvFilename: 'CV-Mamadou-Aliou-Barry.pdf',
  intro:
    "Étudiant en Licence 3 Réseaux, Systèmes et Sécurité à SUPDECO Dakar et en Licence 2 Développement Web & Mobile à l'UNCHK. Je conçois, administre et sécurise des infrastructures réseau et systèmes (FortiGate, Cisco, Active Directory, Zabbix, Wazuh SIEM) avec un objectif clair : intégrer une équipe IT en stage en administration réseaux, systèmes ou cybersécurité (Blue Team).",
  heroRoles: [
    'Administration Réseaux & Systèmes',
    'Cybersécurité Défensive (Blue Team)',
    'FortiGate · Cisco IOS · EVE-NG',
    'Supervision Zabbix · Wazuh SIEM · Active Directory',
  ],
  techMarquee: [
    'FortiGate',
    'Cisco IOS',
    'EVE-NG',
    'Zabbix',
    'Wazuh SIEM',
    'Active Directory',
    'Windows Server 2025',
    'pfSense',
    'Ubuntu Server',
    'Fedora',
    'Wireshark',
    'Nmap',
    'PowerShell',
    'iptables',
    'VMware',
    'Python',
    'PHP Laravel',
    'Java Maven',
    'MySQL',
  ],
  aboutParagraphs: [
    "Passionné par l'administration d'infrastructures IT, la supervision réseau et la cybersécurité défensive (Blue Team), j'ancre mon apprentissage dans des laboratoires concrets reproduisant des environnements d'entreprise réalistes sous EVE-NG, VMware et QEMU/KVM.",
    "De la haute disponibilité pare-feu FortiGate et des tunnels VPN IPsec multi-sites jusqu'aux migrations Active Directory sans interruption de service et à la détection d'intrusions via Wazuh SIEM, je documente rigoureusement mes architectures et mes procédures sur GitHub.",
    "En parallèle de ma Licence 3 à SUPDECO Dakar (où j'interviens également comme stagiaire au service informatique) et de mon cursus complémentaire à l'UNCHK, je réalise des prestations de support et de maintenance IT auprès de clients locaux (AB-TECH)."
  ],
  languages: [
    { name: 'Français', level: 'Courant' },
    { name: 'Anglais', level: 'Technique' },
  ],
  qualities: ['Curiosité', 'Polyvalence', 'Rigueur', 'Motivation'],
  credlyVerifiedSkillsCount: 30,
};

export const TIMELINE: TimelineItem[] = [
  {
    id: 'exp-supdeco',
    role: 'Stagiaire — Service informatique',
    organization: 'SUPDECO Dakar',
    period: 'Juillet 2026 – Aujourd’hui',
    type: 'experience',
    details: [
      'Assistance technique et accompagnement quotidien des étudiants et du personnel administratif.',
      'Diagnostic et résolution d’incidents matériels, logiciels et de connectivité réseau au sein du campus.',
      'Installation, configuration et maintenance des postes de travail ; suivi des demandes et incidents.',
    ],
  },
  {
    id: 'exp-abtech',
    role: 'Technicien support & maintenance IT — Indépendant',
    organization: 'Prestations freelance · AB-TECH',
    period: '2026 – Aujourd’hui',
    type: 'experience',
    details: [
      'Diagnostic de pannes matérielles et logicielles ; réinstallation et optimisation de systèmes Windows et Linux.',
      'Déploiement logiciel et configuration d’équipements informatiques et réseau (pare-feu, routeurs, commutateurs).',
    ],
  },
  {
    id: 'edu-supdeco',
    role: 'Licence 3 — Réseaux, Systèmes et Sécurité',
    organization: 'SUPDECO Dakar',
    period: 'En cours',
    type: 'education',
    details: [
      'Administration des réseaux d’entreprise (Cisco IOS, VLAN, routage, WAN, VPN IPsec), pare-feu (FortiGate, pfSense), Windows Server / Linux et sécurité défensive.',
    ],
  },
  {
    id: 'edu-unchk',
    role: 'Licence 2 — Développement Web & Mobile',
    organization: 'Université Numérique Cheikh Hamidou Kane (UNCHK)',
    period: 'En cours',
    type: 'education',
    details: [
      'Conception logicielle, développement web (PHP/Laravel, HTML, CSS, JavaScript), programmation orientée objet et modélisation UML / bases de données MySQL.',
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'reseaux',
    title: 'Réseaux & Infrastructures',
    subtitle: 'Conception WAN/LAN, routage, segmentation et haute disponibilité',
    accent: 'sky',
    items: [
      'Cisco IOS (Switching & Routing)',
      'FortiGate (HA, VPN IPsec IKEv2, VLANs, DHCP Relay, Policies)',
      'pfSense (NAT, Filtrage, Policies)',
      'OSPF & Routage Inter-VLAN',
      'HSRP / FHRP',
      'ACL Étendues & DMZ',
      'TCP/IP, VLSM, DNS, DHCP, SSH',
    ],
  },
  {
    id: 'cyber',
    title: 'Cybersécurité Défensive (Blue Team)',
    subtitle: 'Supervision, détection d’intrusions, analyse de trafic et durcissement',
    accent: 'emerald',
    items: [
      'Wazuh SIEM (Manager, Agent, Détection)',
      'Zabbix (SNMPv2c, Agent 2, Alerting Discord)',
      'Nmap & Wireshark',
      'iptables & Filtrage réseau',
      'Forensics & Threat Hunting',
      'Durcissement Linux & Windows',
      'Analyse d’attaques (Force brute, SYN Flood)',
    ],
  },
  {
    id: 'systemes',
    title: 'Systèmes & Virtualisation',
    subtitle: 'Administration serveurs, annuaires et environnements de laboratoire',
    accent: 'indigo',
    items: [
      'Windows Server 2019 / 2025 (AD DS, DNS, DHCP, FSMO, GPO)',
      'PowerShell (Gestion services & AD)',
      'Linux (Fedora, Ubuntu Server, Kali Linux)',
      'EVE-NG',
      'VMware Workstation & VirtualBox',
      'Cisco Packet Tracer',
      'Support & Maintenance IT',
    ],
  },
  {
    id: 'dev',
    title: 'Développement & Bases de Données',
    subtitle: 'Scripting, applications web/desktop et modélisation de données',
    accent: 'amber',
    items: [
      'Python',
      'Java (Maven)',
      'PHP (Laravel)',
      'C# (WinForms) & Langage C',
      'HTML, CSS & JavaScript',
      'MySQL',
      'UML, Git & GitHub',
    ],
  },
];

export const PROJECTS: Project[] = [
  {
    id: 'multisite-supdeco',
    index: '01',
    title: 'Lab d’entreprise multi-sites Supdeco (FortiGate / EVE-NG)',
    shortTitle: 'Architecture Multi-Sites Supdeco',
    category: 'Réseaux & Infra',
    period: '2026',
    context: 'Projet phare · Architecture WAN & Services Centraux',
    summary:
      'Interconnexion Hub & Spoke entre Dakar (FortiDakar), Thiès et Saint-Louis via VPN IPsec IKEv2, avec Active Directory supdeco.local et DHCP centralisé multi-VLAN.',
    description:
      'Conception et simulation d’une infrastructure d’entreprise multi-sites reliant le siège de Dakar aux agences de Thiès et Saint-Louis. L’architecture repose sur des pare-feu FortiGate en topologie Hub & Spoke avec chiffrement IPsec IKEv2, segmentation VLAN stricte et centralisation des services d’annuaire et d’adressage.',
    highlights: [
      'Topologie Hub & Spoke : FortiDakar comme concentrateur VPN vers les sites distants de Thiès et Saint-Louis.',
      'Tunnels VPN IPsec IKEv2 sécurisés avec contrôle granulaire des flux via politiques pare-feu FortiGate.',
      'Déploiement d’Active Directory (supdeco.local) structuré avec des Unités d’Organisation (OUs) par site et par service.',
      'Attribution IP automatisée par serveur DHCP centralisé et relais DHCP multi-VLAN entre les différents sites.',
    ],
    stack: ['FortiGate', 'EVE-NG', 'VPN IPsec IKEv2', 'Active Directory', 'DHCP Relay', 'VLANs'],
    images: [
      {
        src: './assets/labs/multisite-supdeco.svg',
        caption: 'Schéma d’architecture Hub & Spoke — Dakar (FortiDakar), Thiès et Saint-Louis',
      },
    ],
    featured: true,
  },
  {
    id: 'fortigate-ha',
    index: '02',
    title: 'Cluster FortiGate HA & Routage DMZ sous EVE-NG',
    shortTitle: 'FortiGate HA Actif/Passif & HSRP',
    category: 'Réseaux & Infra',
    period: '2026',
    context: 'Lab Réseaux & Haute Disponibilité',
    summary:
      'Infrastructure d’entreprise complète avec redondance à 3 niveaux : cluster FortiGate Actif/Passif, passerelles Cisco HSRP, segmentation en 5 VLANs et DMZ.',
    description:
      'Déploiement et validation d’une architecture hautement disponible sous EVE-NG intégrant un cluster de deux pare-feu FortiGate (FGT-1/FGT-2) avec lien Heartbeat, une redondance de passerelle L3 Cisco HSRP (R1 Master / R2 Backup) et un basculement (failover) testé sans interruption de service.',
    highlights: [
      'Cluster FortiGate Actif/Passif synchronisé avec basculement automatique validé en conditions réelles.',
      'Redondance cœur de réseau L3 via HSRP entre routeurs Cisco R1 (Master) et R2 (Backup).',
      'Segmentation 802.1Q en 5 VLANs : Utilisateurs (10), Serveurs Internes (20), DMZ (30), VoIP (40) et Management (50).',
      'Service DHCP DMZ provisionné directement sur le cluster FortiGate.',
    ],
    stack: ['FortiGate VM64', 'EVE-NG', 'HA Actif/Passif', 'Cisco HSRP', 'VLAN 802.1Q', 'DMZ'],
    githubUrl: 'https://github.com/alioubarry20/lab-fortigate-ha',
    images: [
      {
        src: './assets/labs/fortigate-ha-topo.png',
        caption: 'Topologie complète sous EVE-NG (FGT-1/FGT-2 HA, R1/R2 HSRP, SW1/SW2 et 5 VLANs)',
      },
      {
        src: './assets/labs/fortigate-ha-failover.png',
        caption: 'Validation du basculement automatique (failover) du cluster FortiGate HA',
      },
    ],
    featured: true,
  },
  {
    id: 'zabbix-monitoring',
    index: '03',
    title: 'Supervision Centralisée Zabbix & Alerting Discord',
    shortTitle: 'Supervision Zabbix & Alertes Discord',
    category: 'Cybersécurité',
    period: '2025 – 2026',
    context: 'Stage L2 · DSI SUPDECO Dakar',
    summary:
      'Déploiement de Zabbix 6.0.48 LTS sous EVE-NG pour superviser équipements Cisco (SNMPv2c) et serveurs Windows/Linux (Agent 2) avec alertes Discord temps réel.',
    description:
      'Projet de mise en place d’une supervision centralisée pour la DSI de SUPDECO Dakar afin de passer d’une détection réactive des pannes à un suivi proactif. L’infrastructure émulée sous EVE-NG collecte les métriques réseau et système et déclenche automatiquement des alertes sur Discord en cas d’incident.',
    highlights: [
      'Déploiement complet de Zabbix 6.0.48 LTS (base MySQL) sur Ubuntu Server dans le VLAN 20 IT.',
      'Supervision des équipements Cisco (Routeur R4 et Switch SW-1) en SNMPv2c : trafic Trunk, pertes ICMP, état des interfaces.',
      'Monitoring des postes Windows 10 et serveurs Linux via Zabbix Agent 2 (CPU, RAM, services).',
      'Intégration de webhooks Discord avec déclencheurs personnalisés et tests de simulation d’incident (CPU > 85 %, lien Down).',
    ],
    stack: ['Zabbix 6.0 LTS', 'SNMPv2c', 'Zabbix Agent 2', 'Discord Webhook', 'EVE-NG', 'Cisco IOS', 'MySQL'],
    githubUrl: 'https://github.com/alioubarry20/ZabbixNetworkMonitoring',
    images: [
      {
        src: './assets/labs/zabbix-dashboard.png',
        caption: 'Tableau de bord Zabbix « Supervision Parc Informatique SUPDECO » (trafic SW-1 Gi0/0 & disponibilités)',
      },
      {
        src: './assets/labs/zabbix-discord.png',
        caption: 'Notification automatisée d’alerte d’incident transmise en temps réel sur Discord',
      },
      {
        src: './assets/labs/zabbix-cpu-alert.png',
        caption: 'Détection et remontée sur le tableau de bord lors d’un pic CPU simulé',
      },
    ],
    featured: true,
  },
  {
    id: 'ad-migration-2019-2025',
    index: '04',
    title: 'Migration Active Directory Windows Server 2019 → 2025',
    shortTitle: 'Migration AD 2019 → 2025 (FSMO)',
    category: 'Systèmes',
    period: '2026',
    context: 'Lab Administration Systèmes · Domaine supdeco.test',
    summary:
      'Évolution sans coupure d’un contrôleur de domaine Windows Server 2019 vers Windows Server 2025 : réplication AD/DNS, transfert des 5 rôles FSMO et rétrogradation.',
    description:
      'Migration complète du domaine supdeco.test hébergé sur SRV-DC01 (Windows Server 2019) vers un nouveau contrôleur SRV-DC02 (Windows Server 2025) dans un laboratoire QEMU/KVM, en respectant les bonnes pratiques Microsoft afin d’assurer une continuité de service totale côté postes clients.',
    highlights: [
      'Intégration de SRV-DC02 (Windows Server 2025) au domaine existant supdeco.test et promotion en contrôleur de domaine + Catalogue Global.',
      'Transfert complet des 5 rôles FSMO via PowerShell (Move-ADDirectoryServerOperationMasterRole) et vérification par netdom query fsmo.',
      'Validation de la réplication Active Directory, de la résolution DNS et de l’authentification des utilisateurs sur le client Windows.',
      'Rétrogradation propre de l’ancien contrôleur SRV-DC01 et validation finale avec SRV-DC02 seul contrôleur actif.',
    ],
    stack: ['Windows Server 2025', 'Windows Server 2019', 'Active Directory', 'PowerShell', 'DNS', 'FSMO'],
    githubUrl: 'https://github.com/alioubarry20/migration-windows-server-2019-2025',
    images: [
      {
        src: './assets/labs/ad-migration-fsmo.png',
        caption: 'Transfert des 5 rôles FSMO vers SRV-DC02.supdeco.test via PowerShell et validation netdom',
      },
      {
        src: './assets/labs/ad-migration-dc2.png',
        caption: 'Validation finale : SRV-DC02 unique contrôleur de domaine opérationnel après rétrogradation de DC1',
      },
    ],
    featured: true,
  },
  {
    id: 'homelab-wazuh',
    index: '05',
    title: 'HomeLab Wazuh SIEM — Détection d’Intrusion & Durcissement',
    shortTitle: 'HomeLab Wazuh SIEM & Hardening',
    category: 'Cybersécurité',
    period: '2026',
    context: 'Examen pratique Blue Team · VMware Workstation',
    summary:
      'Cycle complet d’attaque et de défense : compromission d’un serveur Ubuntu vulnérable (SSH, Apache, DVWA) depuis Kali Linux, détection temps réel Wazuh SIEM et remédiation.',
    description:
      'Mise en place d’un laboratoire isolé (VMnet4, 10.0.2.0/24) composé d’un manager Wazuh (Dashboard, Indexer, Manager), d’un serveur Ubuntu 22.04 volontairement mal configuré équipé de l’agent Wazuh, et d’une machine Kali Linux pour démontrer l’intérêt concret d’un SIEM et du durcissement système.',
    highlights: [
      'Déploiement de la stack complète Wazuh Manager 4.7 et enrôlement de l’agent sur la cible Ubuntu Server 22.04.',
      'Configuration volontaire de failles réalistes : authentification SSH par mot de passe faible, Apache mal sécurisé et application DVWA.',
      'Exécution de phases de reconnaissance (Nmap) et d’attaques (Hydra, exploitation web) suivies en direct dans les alertes Wazuh.',
      'Application des mesures correctives (hardening SSH, politiques de mots de passe, sécurisation Apache) et vérification de la remédiation.',
    ],
    stack: ['Wazuh SIEM', 'Ubuntu Server', 'Kali Linux', 'DVWA', 'Nmap', 'VMware', 'Hardening'],
    githubUrl: 'https://github.com/alioubarry20/HomeLabWazuh-kali',
    images: [
      {
        src: './assets/labs/wazuh-siem-lab.svg',
        caption: 'Architecture du HomeLab VMware : Kali Linux (10.0.2.50) → Cible Ubuntu + Agent (10.0.2.128) → Wazuh Manager (10.0.2.10)',
      },
    ],
  },
  {
    id: 'bruteforce-synflood',
    index: '06',
    title: 'TP Cybersécurité — Force Brute (SSH/FTP) & SYN Flood',
    shortTitle: 'Analyse Force Brute & SYN Flood',
    category: 'Cybersécurité',
    period: '2026',
    context: 'Laboratoire L3 · Réseaux, Systèmes & Sécurité',
    summary:
      'Observation d’attaques réseau (force brute SSH/FTP, SYN Flood hping3) en environnement isolé, analyse TCP sous Wireshark et mise en place de défenses iptables.',
    description:
      'Laboratoire pratique réalisé entre Kali Linux et Metasploitable 2 visant à comprendre finement les mécanismes d’attaques réseau courantes au niveau paquet, puis à déployer et évaluer des contre-mesures défensives concrètes.',
    highlights: [
      'Reconnaissance réseau (Nmap) et tests d’attaques par force brute sur services FTP et SSH avec Metasploit.',
      'Simulation contrôlée d’un SYN Flood avec hping3 et inspection fine des flags TCP sous Wireshark.',
      'Mise en place de règles de filtrage et de limitation de débit avec iptables pour contrer le trafic malveillant.',
      'Verrouillage des comptes vulnérables et analyse technique des limites de Fail2ban sur un système cible ancien.',
    ],
    stack: ['Kali Linux', 'Wireshark', 'iptables', 'Nmap', 'hping3', 'Metasploit', 'Blue Team'],
    githubUrl: 'https://github.com/alioubarry20/Attaques-par-force-brute-et-SYN-Flood',
    images: [
      {
        src: './assets/labs/blueteam-bruteforce.svg',
        caption: 'Synthèse attaque/défense : force brute SSH/FTP, SYN Flood, analyse Wireshark et filtrage iptables',
      },
    ],
  },
  {
    id: 'cisco-acl-dmz',
    index: '07',
    title: 'Sécurité Réseau Cisco — ACL Étendues & Zone Démilitarisée (DMZ)',
    shortTitle: 'Cisco ACL Étendues & DMZ',
    category: 'Réseaux & Infra',
    period: '2026',
    context: 'TP Sécurité Réseau · Cisco Packet Tracer',
    summary:
      'Architecture d’entreprise à 3 zones (Internet, DMZ, LAN privé) protégée par NAT interne/externe et listes de contrôle d’accès (ACL) étendues sur routeurs Cisco.',
    description:
      'Simulation d’une infrastructure hébergeant un serveur web public (www.entreprise.com) isolé en DMZ afin d’exposer les services web vers Internet tout en bloquant tout accès direct depuis l’extérieur vers le réseau interne de l’entreprise.',
    highlights: [
      'Séparation stricte en 3 zones : Internet (216.90.80.0/24), DMZ (10.0.0.0/29) et LAN Entreprise (172.16.0.0/16).',
      'Configuration du NAT externe et interne sur deux routeurs Cisco 2620XM distincts.',
      'Écriture de règles ACL étendues autorisant uniquement les flux légitimes vers le serveur web DMZ et protégeant le réseau interne.',
      'Mise en place des services DNS et DHCP internes pour les postes clients.',
    ],
    stack: ['Cisco IOS', 'Packet Tracer', 'ACL Étendues', 'DMZ', 'NAT', 'DNS/DHCP'],
    githubUrl: 'https://github.com/alioubarry20/ACL-DMZ-CISCO',
    images: [
      {
        src: './assets/labs/cisco-acl-dmz.png',
        caption: 'Topologie Cisco Packet Tracer 3 zones : Internet, DMZ (10.0.0.0/29) et réseau interne (172.16.0.0/16)',
      },
    ],
  },
  {
    id: 'abtech-support',
    index: '08',
    title: 'Support IT, Maintenance & Déploiement Freelance (AB-TECH)',
    shortTitle: 'Support IT & Maintenance (AB-TECH)',
    category: 'Développement & IT',
    period: '2026 – Aujourd’hui',
    context: 'Prestations indépendantes · Dakar',
    summary:
      'Diagnostic matériel et logiciel, réinstallation Windows/Linux, déploiement logiciel et configuration d’équipements réseau pour des clients locaux.',
    description:
      'Activité indépendante d’assistance informatique de proximité couvrant le dépannage de postes, l’installation complète de systèmes d’exploitation et la mise en service d’équipements réseau pour particuliers et petites structures locales.',
    highlights: [
      'Diagnostic complet de pannes matérielles et logicielles, récupération et sauvegarde de données.',
      'Réinstallation propre et optimisation de systèmes Windows et Linux ainsi que des suites bureautiques.',
      'Déploiement logiciel, mise à jour de sécurité et configuration initiale des postes de travail.',
      'Installation et paramétrage de routeurs, commutateurs et pare-feu locaux.',
    ],
    stack: ['Support IT', 'Windows', 'Linux', 'Diagnostic Matériel', 'Réseau LAN', 'Maintenance'],
    images: [
      {
        src: './assets/labs/abtech-support.svg',
        caption: 'Périmètre d’intervention AB-TECH : Diagnostic, Déploiement Systèmes et Équipements Réseau',
      },
    ],
  },
  {
    id: 'maintenance-interne-laravel',
    index: '09',
    title: 'Application Web de Suivi de Maintenance Interne',
    shortTitle: 'Maintenance Interne (Laravel)',
    category: 'Développement & IT',
    period: '2026',
    context: 'Projet Développement Web · PHP Laravel & Frontend',
    summary:
      'Plateforme web centralisant les signalements de pannes internes (informatique, électricité, climatisation, mobilier) avec suivi structuré des interventions.',
    description:
      'Conçue pour remplacer les remontées dispersées par e-mail ou WhatsApp au sein d’une école ou organisation, cette application sépare un backend API Laravel et un frontend moderne Vite pour tracer chaque ticket de maintenance.',
    highlights: [
      'Architecture découplée backend PHP/Laravel + frontend JavaScript/Vite.',
      'Centralisation des demandes de maintenance par catégorie et suivi transparent de leur état.',
      'Complétée sur GitHub par d’autres réalisations applicatives telles que CahierDeTexte (Java Maven, exports PDF/Excel) et un projet IoT Wemos/ThingSpeak.',
    ],
    stack: ['PHP', 'Laravel', 'JavaScript', 'Vite', 'MySQL', 'Git'],
    githubUrl: 'https://github.com/alioubarry20/maintenanceInterne',
    images: [
      {
        src: './assets/labs/maintenance-laravel.svg',
        caption: 'Architecture découplée Laravel + Frontend Vite + MySQL pour le suivi des tickets de maintenance interne',
      },
    ],
  },
];

export const CERTIFICATIONS: Certification[] = [
  {
    id: 'cisco-career-path',
    title: 'Network Technician Career Path',
    issuer: 'Cisco Networking Academy',
    date: '12 mars 2026',
    badgeUrl: 'https://www.credly.com/badges/d007f948-e9e8-4b0b-b628-885522cd0bb6',
    imageUrl: 'https://images.credly.com/images/978f88dc-c247-4093-9d39-6efac3651297/image.png',
    category: 'Parcours Certifiant',
  },
  {
    id: 'cisco-devices-config',
    title: 'Networking Devices and Initial Configuration',
    issuer: 'Cisco Networking Academy',
    date: '17 mai 2026',
    badgeUrl: 'https://www.credly.com/badges/52828fe2-968f-421e-ac73-8be250550591',
    imageUrl: 'https://images.credly.com/images/88316fe8-5651-4e61-a6be-5be1558f049e/image.png',
    category: 'Configuration Cisco',
  },
  {
    id: 'cisco-addressing',
    title: 'Network Addressing and Basic Troubleshooting',
    issuer: 'Cisco Networking Academy',
    date: '20 mars 2026',
    badgeUrl: 'https://www.credly.com/badges/d72ad674-3e1b-4bb6-9964-b4fcba33a4c2',
    imageUrl: 'https://images.credly.com/images/49c099bd-8542-4f48-8c03-f21799dcaf51/image.png',
    category: 'Adressage & Dépannage',
  },
  {
    id: 'cisco-support-security',
    title: 'Network Support and Security',
    issuer: 'Cisco Networking Academy',
    date: '11 mars 2026',
    badgeUrl: 'https://www.credly.com/badges/b2ae1bdb-6dde-4531-b8b0-50ce77d52b01',
    imageUrl: 'https://images.credly.com/images/a4dd891f-7bf5-4938-8241-50dc81e8cc00/image.png',
    category: 'Support & Sécurité',
  },
  {
    id: 'cisco-basics',
    title: 'Networking Basics',
    issuer: 'Cisco Networking Academy',
    date: '19 janvier 2026',
    badgeUrl: 'https://www.credly.com/badges/c74394bd-4bb1-4542-a707-f6dab83edd70',
    imageUrl: 'https://images.credly.com/images/5bdd6a39-3e03-4444-9510-ecff80c9ce79/image.png',
    category: 'Fondamentaux Réseaux',
  },
  {
    id: 'cisco-intro-cyber',
    title: 'Introduction to Cybersecurity',
    issuer: 'Cisco Networking Academy',
    date: '17 janvier 2026',
    badgeUrl: 'https://www.credly.com/badges/ca6ac683-ee42-413c-ad2f-e0a6a22f6ca1',
    imageUrl: 'https://images.credly.com/images/af8c6b4e-fc31-47c4-8dcb-eb7a2065dc5b/I2CS__1_.png',
    category: 'Cybersécurité',
  },
];

export const EVENTS: TechEvent[] = [
  {
    id: 'nuit-du-hack',
    title: 'Nuit du Hack — Dakar',
    location: 'Dakar, Sénégal',
    role: 'Participant · Blue Team / CTF',
    description:
      'Participation aux challenges pratiques de cybersécurité orientés défense, analyse d’incidents, forensics et résolution d’épreuves Capture The Flag.',
    tags: ['Blue Team', 'CTF', 'Forensics', 'Threat Hunting'],
  },
  {
    id: 'sipen-2026',
    title: 'SIPEN 2026',
    location: 'Dakar, Sénégal',
    role: 'Participant · Salon International',
    description:
      'Veille technologique, échanges avec les professionnels de l’écosystème numérique, des infrastructures et de la cybersécurité à Dakar.',
    tags: ['Veille Tech', 'Networking', 'Écosystème IT'],
  },
];
