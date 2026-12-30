//VARIABLES DES BOUTONS DU FORMULAIRE DE CONTACT
const BoutonContact = document.querySelector('.BoutonContact');
const PopUp = document.querySelector('.PopUp');
const Fermer = document.querySelector('.Fermer');
const FormulaireContact = document.querySelector('.FormulaireContact')

//OUVRIR POP UP DE CONTACT
BoutonContact.addEventListener('click', () => {
   PopUp.style.display = 'flex'; 
});

//FERMER POP UP DE CONTACT
Fermer.addEventListener('click', () => {
   PopUp.style.display = 'none'; 
});

//FERMER POP UP EN CLIQUANT EN DEHORS DE CELLE-CI
window.addEventListener('click', (e) => {
    if (e.target === PopUp) {
        PopUp.style.display = 'none';
    }
});

//ENVOI DU FORMULAIRE
FormulaireContact.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Récupérer les valeurs
    const nom = document.querySelector('.Nom').value;
    const prenom = document.querySelector('.Prenom').value;
    const email = document.querySelector('.Email').value;
    const message = document.querySelector('.Message').value;
    
    // Créer le lien mailto
    const mailtoLink = `mailto:elise-degardin-portfoliodev@proton.me?body=${encodeURIComponent(
        `Nom: ${nom}\nPrénom: ${prenom}\nEmail: ${email}\n\nMessage:\n${message}`
    )}`;
    
    // Ouvrir le client mail
    window.location.href = mailtoLink;
    
    // Fermer la pop-up et réinitialiser le formulaire
    PopUp.style.display = 'none';
    FormulaireContact.reset();

});

// REDIMENSIONNER LA POP-UP QUAND LE CLAVIER APPARAÎT/DISPARAÎT (mobile)
if (window.visualViewport) {
    // visualViewport = la zone VRAIMENT visible (hors clavier)
    const majHauteurPopUp = () => {
        // La pop-up épouse la hauteur visible, clavier déployé ou non
        PopUp.style.height = window.visualViewport.height + 'px';
    };

    // À chaque redimensionnement de la zone visible (clavier ouvert/fermé,
    // rotation de l'écran, barre d'adresse qui se replie), on réajuste
    window.visualViewport.addEventListener('resize', majHauteurPopUp);

    // Et un premier calibrage au chargement de la page
    majHauteurPopUp();
}

//VARIABLES TRADUCTION FRANCAIS/ANGLAIS
const button = document.querySelector('.English');
let isTranslated = false;

//ACTIONS DU BOUTON DE TRADUCTION
button.addEventListener('click', function() {
    const translations = {

        //HEADER :

        'Me contacter':'Contact me',

        'English': 'Français',

        //FORMULAIRE ME CONTACTER :

        "Pour me contacter,": "To contact me,",

        "c'est ici !":"It's here !",

        'Nom :': 'Last name :',

        'Prénom :': 'First name :',

        'Email :': 'Email :',

        'Message :': 'Message :',

        'Envoyer': 'Send',
    
        // Présentation

        "Bienvenue sur mon portfolio (Mon premier projet) !":"Welcome on my portfolio (My first project) !",

        "Je m'appelle Elise et j'entre en": "My name is Elise and I'm entering a",
        "formation Administrateur Systèmes et Réseaux": "Systems and Network Administrator training program",
        "en Janvier qui nécessite un": "in January which requires a",
        "stage de 6 mois": "6-month internship",
        "à partir de Juin 2027.": "starting June 2027.",

        "J'ai commencé à programmer lors de mon début de formation en": "I started programming at the beginning of my studies in",
        "BTS Services Informatiques aux Organisations": "BTS in IT Services for Organizations (a French 2-year technical degree)",
        "puis j'ai continué mon apprentissage en tant qu'autodidacte. Je continue d'utiliser": "then I continued learning on my own. I still use",
        "et": "and",
        "pour mon portfolio et mes projets accessibles directement dessus.": "for my portfolio and the projects directly accessible on it.",

        "A la suite de la montée de l'IA dans la programmation, et ainsi pour aller dans un domaine tech qui me va mieux, je continue dans le": "Following the rise of AI in programming, and to move into a tech field that suits me better, I'm continuing in",
        "domaine de l'administration systèmes et réseaux": "systems and network administration",

        "J'administre et sécurise": "I administer and secure",
        "mon propre réseau local": "my own local network",
        "à la maison, programmé": "at home, running",
        "Pi-hole sur un Raspberry Pi 5": "Pi-hole on a Raspberry Pi 5",
        ", et": ", and",
        "je bidouille des périphériques et composants électroniques": "I tinker with devices and electronic components",
        "dès que j'ai du temps libre.": "whenever I have free time.",

        "Si besoin, vous pouvez me contacter par mail via le formulaire de contact.": "If needed, you can contact me by email via the contact form.",

        "Vous pouvez aussi me suivre sur :": "You can also follow me on:",

        "Bonne visite !":"Enjoy your visit !",

        //TITRE SECTION : PROJETS :

        'MES PROJETS :': 'MY PROJECTS :',
        
        //PROJET 2 : TO DO LIST :

        'PROJET 2 :':'2ND PROJECT :',

        'Finalisé': 'Complete',

        "Pour gérer tes tâches du quotidien avec facilité, encouragements et mignonnerie, quoi de mieux ?": "To manage your daily tasks easily, with encouragement and cuteness, what could be better ?",

        "Que ce soit pour le travail, les courses, ou même les projets personnels, elle est faite pour toi !": "Whether it's for work, shopping or even personal projects, it's made for you!",

        'Langages utilisés :': 'Used languages :',

        'Fonctionnalités :': 'Features :',

        '- Toutes les cases sont modifiables.': '- All boxes are editable.',

        '- Possibilité de cocher les tâches effectuées.': '- Possibility to check off completed tasks.',

        '- Possibilité de remettre le tableau à neuf.': '- Possibility to reset the table.',

        '- Anglais et Français disponibles.': '- English and French available.',

        '- Mode clair et mode sombre disponibles.': '- Light and dark mode available.',

        '- Félicitations si tâches effectuées.': '- Congratulations if tasks completed.',

        '- Rappels de tâches non remplies avant remise à zéro du tableau.': '- Reminders of uncompleted tasks before resetting the table.',

        //PROJET 3 : REFONTE SITE CAF :

        'PROJET 3 :':'3RD PROJECT :',

        'REFONTE DU SITE DE LA CAF':'CAF WEBSITE REDESIGN',

        "Déclinaison grand écran finalisée":"Large-screen version complete",

        "Je ne trouvais pas le site de la CAF très ergonomique, j'ai donc décidé de le refaire à ma façon.": "I din't find the CAF website very user-friendly, so I decided to redo it my way.",

        "Points positifs :":"Positive points :",

        '- Site plus ergonomique.': '- More user-friendly site.',

        '- Navigation plus fluide.': '- Smoother navigation.',
        
        '- Design plus moderne.': '- More modern design.',
        
        //PROJET 4 : ARCHITECTURE ET SECURISATION D'UN RESEAU LOCAL COMPLET :

        "PROJET 4 : NOVEMBRE-DECEMBRE 2026":"4TH PROJECT : NOVEMBER-DECEMBER 2026",

        "ARCHITECTURE ET SÉCURISATION D'UN RÉSEAU LOCAL COMPLET":"ARCHITECTURE AND SECURITY OF A COMPLETE LOCAL NETWORK",

        "Maintenance permanente":"Ongoing maintenance",

        "Conception, audit et défense en profondeur d'un réseau domestique multi-machines :":"Design, audit and defense-in-depth of a multi-machine home network :",

        "Conception et administration complètes d'un réseau local de 8 appareils hétérogènes (Linux Ubuntu, Fedora, Debian, iOS) autour d'un adressage maîtrisé : IP statiques et réservations DHCP par adresse MAC, afin de figer l'identité de chaque machine et de servir de fondation aux règles de pare-feu." : "Full design and administration of an 8-device heterogeneous local network (Ubuntu, Fedora, Debian, iOS) built on controlled addressing : static IPs and DHCP reservations by MAC address, to pin down the identity of each machine and serve as the foundation for firewall rules.",

        "Sécurité en couches (défense en profondeur) :":"Layered security (defense in depth) :",

        "Pare-feu ufw sur chaque machine, selon un principe de moindre privilège : les postes clients n'ont aucune règle entrante, les serveurs n'ouvrent que leurs ports de service, restreints au LAN ;":"UFW firewall on every machine following the principle of least privilege : client workstations have no inbound rules, servers only open their service ports, restricted to the LAN ;",

        "Filtrage sortant en liste blanche sur le poste d'administration : chaque flux sortant est une exception explicite et documentée (DNS, NTP, HTTPS, SSH ciblé, tunnel VPN) ;":"Whitelist-based egress filtering on the administration workstation : every outbound flow is an explicit, documented exception (DNS, NTP, HTTPS, targeted SSH, VPN tunnel) ;",

        "Accès SSH durci et restreint par IP source (PermitRootLogin no, limitation des tentatives, fail2ban avec bannissement automatique) : seules deux machines d'administration désignées peuvent joindre les serveurs ;":"Hardened SSH access restricted by source IP (PermitRootLogin no, attempt rate limiting, fail2ban with automatic banning) : only two designated administration machines can reach the servers ;",

        "Audit de sécurité système avec Lynis (248 tests) et durcissement du noyau via sysctl (11 paramètres noyau durcis) ;":"System security audit with Lynis (248 tests) and kernel hardening via sysctl (11 hardened parameters) :",
        
        "Mises à jour de sécurité automatisées (unattended-upgrades) ;":"Automated security updates (unattended-upgrades) ;",

        "Durcissement du Wi-Fi (WPS désactivé, WPA2-AES minimum) et doctrine documentée : la box garde la porte du LAN, le pare-feu garde chaque machine à l'intérieur.":"Wi-Fi hardening (WPS disabled, WPA2-AES minimum) and a documented security policy : the router guards the LAN's front door, the firewall guards each machine inside.",

        //PROJET 4 : ARCHITECTURE ET SECURISATION D'UN RESEAU LOCAL COMPLET : Compétences :

        "Adressage IP/plan d'adressage":"IP addressing / addressing plan",

        "Pare-feu (ufw/nftables)":"Firewalling (UFW/nftables)",

        "SSH durci":"SSH hardening",

        "Audit de durcissement":"Hardening audit",

        "Documentation technique et doctrine écrite":"Technical documentation and written security policy",

        //PROJET 4 : ARCHITECTURE ET SECURISATION D'UN RESEAU LOCAL COMPLET : Acquis clé :

        "Acquis clé :":"Key takeaway :",

        "La discipline du diagnostic en entonnoir (DNS → ICMP → port → application), appliquée et documentée sur des incidents réels, comme une dérive DNS silencieuse découverte par relevé resolvectl alors que rien ne semblait en panne.":"The funnel diagnostic discipline (DNS → ICMP → port → application), applied and documented on real incidents, such as a silent DNS drift uncovered through a resolvectl survey while nothing seemed to be wrong.",

        //PROJET 5 :  SERVEUR DNS FILTRANT PI-HOLE SUR RASPBERRY PI : INTRO :

        "PROJET 5 : DECEMBRE 2026":"5TH PROJET : DECEMBER 2026",

        "SERVEUR DNS FILTRANT PI-HOLE SUR RASPBERRY PI":"PI-HOLE FILTERING DNS SERVER ON RASPBERRY PI",

        "Maintenance permanente":"Ongoing maintenance",

        "Déploiement et exploitation d'un serveur DNS filtrant sur Raspberry Pi 5 :":"Deployment and operations of a filtering DNS server on Raspberry Pi 5 :",

        "Le serveur DNS du projet 5 est un des rôles servis par le réseau du projet 4.":"The DNS server of the 5th project is one of the roles served by the network of the 4th project.",

        "Transformation d'un Raspberry Pi 5 en serveur DNS récursif filtrant pour l'ensemble du réseau local : résolution centralisée, blocage des domaines publicitaires et de tracking à la source, interface d'administration chiffrée.":"Turning a Raspberry Pi 5 into a filtering recursive DNS server for the entire local network: centralized resolution, ad and tracking domain blocking at the source, encrypted administration interface.",

        //PROJET 5 :  SERVEUR DNS FILTRANT PI-HOLE SUR RASPBERRY PI : REALISATION :

        "Réalisation :":"Implementation :",

        "Installation et configuration de Pi-hole v6, résolveur amont verrouillé (Cloudflare), interface d'administration servie en HTTPS via certificat local (mkcert, PKI maison) ;":"Pi-hole v6 installation and configuration, locked upstream resolver (Cloudflare), administration interface served over HTTPS with a local certificate (mkcert, homemade PKI) ;",

        "Pare-feu minimaliste : seuls les ports de service (DNS 53, admin 443) sont ouverts, restreints au LAN ; SSH limité aux seules IP d'administration, avec fail2ban en protection anti-brute-force ;":"Minimal firewall : only the service ports (DNS 53, admin 443) are open, restricted to the LAN ; SSH limited to the administration IPs only, with fail2ban as brute-force protection ;",

        "Sauvegarde et plan de reprise : export de configuration chiffré de bout en bout (Teleporter) répliqué vers un stockage cloud chiffré, procédure de reconstruction éprouvée en conditions réelles (reconstruction intégrale du serveur avec restauration de la doctrine documentée) ;":"Backup and recovery plan : end-to-end encrypted configuration export (Teleporter) replicated to encrypted cloud storage, a recovery procedure tested in a real incident (full server rebuild with restoration of the documented policy) ;",

        "Maintenance automatisée : mises à jour de sécurité Debian automatiques, script de mise à jour hebdomadaire planifié (cron) pour l'application elle-même ;":"Automated maintenance : Debian security updates applied automatically, a weekly scheduled update script (cron) for the application itself ;",

        "Nettoyage des interfaces : désactivation du Wi-Fi au profit d'un lien Ethernet unique (doctrine « un serveur fixe = une seule interface »).":"Interface cleanup : Wi-Fi disabled in favor of a single Ethernet link (policy: a fixed server has one network interface only).",

        //PROJET 5 :  SERVEUR DNS FILTRANT PI-HOLE SUR RASPBERRY PI : COMPETENCES : 

        "Compétences :":"Skills :",

        "DNS (zones, résolution, DHCP)":"DNS (zones, resolution, DHCP)",

        "Administration Debian/Raspberry Pi OS":"Debian / Raspberry Pi OS administration",

        "Pare-feu":"Firewalling",

        "PKI locale (mkcert)":"Local PKI (mkcert)",

        "Sauvegarde/restauration":"Backup/restoration",

        "Planification (cron)":"Scheduling (cron)",

        "Documentation d'exploitation":"Operations documentation",

        //PROJET 5 :  SERVEUR DNS FILTRANT PI-HOLE SUR RASPBERRY PI : ACQUIS CLE : 

        "La doctrine de l'exploitation (pas seulement l'installation) : sauvegardes régulières, échéance de renouvellement de certificat tracée, rituels de vérification écrits. Un service se conçoit à l'installation, il se juge à sa reprise après panne.":"The discipline of operations (not just installation) : regular backups, a tracked certificate renewal deadline, written verification routines. A service is designed at installation time, it is judged by its recovery after a failure.",

        //INCIDENT TECHNIQUE DE DECEMBRE 2026 :

        "INCIDENT TECHNIQUE DE DECEMBRE 2026 :":"TECHNICAL INCIDENT OF DECEMBER 2026 :",

        "MORT SOUDAINE DU SSD INTERNE DU MACBOOK AIR 2012":"SUDDEN INTERNAL SSD DEATH ON THE 2012 MACBOOK AIR",

        "Incident résolu":"Incident resolved",

        "Diagnostic et reconstruction complète d'un poste après panne matérielle :":"Diagnosis and full rebuild of a workstation after hardware failure :",

        "Le SSD du poste d'administration est décédé soudainement : freezes répétés du système, puis certains fichiers corrompus pendant les copies de sauvegarde.":"The SSD of the administration workstation died suddenly : repeated system freezes, then corrupted files during backup copies.",

        "Achat du SSD compatible (Transcend JetDrive 520, 480 Go)":"Purchase of a compatible SSD (Transcend JetDrive 520, 480 GB)",

        "Flash d'Ubuntu 26.04 sur le JetDrive avec Balena Etcher depuis mon pc gaming sous Nobara.":"Ubuntu 26.04 flashed onto the JetDrive with Balena Etcher from my gaming PC running Nobara.",

        "Boot impossible sous Ubuntu 26.04.":"Boot failure with Ubuntu 26.04.",

        "Diagnostic méthodique mené cause par cause (alimentation, périphériques, média d'installation, enfin le disque via S.M.A.R.T.), avec un piège en chemin : un faux coupable identifié et écarté.":"Methodical diagnosis conducted one cause at a time (power supply, peripherals, installation media, finally the disk via S.M.A.R.T.), with a trap along the way : a red herring identified and ruled out.",

        "Compréhension du problème : l'ISO était trop récente pour le MacBook Air 2012. Nouveau flash d'Ubuntu 24.04 LTS sur le JetDrive (déjà booté parfaitement sur le SSD d'origine bien avant sa mort).":"Root cause identified : the ISO was too recent for the 2012 MacBook Air. Ubuntu 24.04 LTS reflashed onto the JetDrive (a version already booted perfectly on the original SSD long before its death).",

        "Boot réussi en 2 minutes chrono.":"Successful boot in 2 minutes flat.",

        //INCIDENT TECHNIQUE DE DECEMBRE 2026 : REMISE EN SERVICE DE BOUT EN BOUT :

        "Remise en service de bout en bout :":"End-to-end restoration to service :",

        "Système vierge installé et doctrine de sécurité restaurée : pare-feu liste blanche sortante, SSH durci, durcissement noyau ;":"Clean system installed and security policy restored : whitelist-based egress filtering, hardened SSH, kernel hardening ;",

        "Inventaire logiciel reconstruit depuis la liste des paquets exportée avant l'incident (le réflexe de documentation qui paie);":"Software inventory rebuilt from the package list exported before the incident (the documentation habit that pays off) ;",

        "PKI locale restaurée depuis ses sauvegardes hors-site, chaîne de confiance validée vers les services internes.":"Local PKI restored from its off-site backups, chain of trust validated with the internal services.",

        //INCIDENT TECHNIQUE DE DECEMBRE 2026 : ACQUIS CLE :

        "La documentation est une assurance-vie. L'incident a démontré que la doctrine écrite et les exports réguliers réduisent une panne totale à quelques heures de reconstruction guidée.":"Documentation is life insurance. The incident proved that a written policy and regular exports reduce a total failure to a few hours of guided rebuild.",

        //PROJET 6 : TABLEAU DE BORD PHYSIQUE POUR PI-HOLE (LCD ET LEDS) : TITRE + CONCEP., CABLAGE, ... :

        "PROJET 6 : DECEMBRE 2026":"6TH PROJECT : DECEMBER 2026",

        "TABLEAU DE BORD PHYSIQUE POUR PI-HOLE (LCD)":"PHYSICAL DASHBOARD FOR PI-HOLE (LCD)",

        "Observabilité permanente":"Continuous observability",

        "Conception, câblage et fiabilisation d'un afficheur physique pour le serveur DNS du réseau domestique :":"Design, wiring and reliability hardening of a physical display for the home network's DNS server :",

        "Le serveur DNS filtrant Pi-hole tourne sur un Raspberry Pi 5 unique ; J'ai voulu que son état soit visible dans la pièce, sans ouvrir un navigateur.":"The Pi-hole filtering DNS server runs on a single Raspberry Pi 5 ; I wanted its status to be visible in the room, without opening a browser.",

        "L'afficheur est construit à partir du kit SunFounder Raphael : un LCD de 16 caractères sur 2 lignes en I2C (module PCF8574, adresse 0x27). Les trois LEDs du montage initial ont été retirées fin décembre 2026 : l'écran seul dit tout ce qu'elles voulaient dire, avec moins de câbles à fiabiliser.":"The display is built from the SunFounder Raphael kit : a 16-character, 2-line LCD over I2C (PCF8574 module, address 0x27). The three LEDs from the initial build were removed in late December 2026 : the screen alone says everything they used to say, with fewer cables to keep reliable.",

        //PROJET 6 : TABLEAU DE BORD PHYSIQUE POUR PI-HOLE (LCD ET LEDS) : INT API ET AFFICHAGE :

        "Intégration API et affichage :":"API integration and display :",

        "Le tableau de bord est écrit en Python (RPLCD pour l'écran, requests pour les API) et alterne deux écrans de 5 secondes : l'écran Pi-hole (nombre de requêtes, requêtes bloquées, pourcentage de filtrage, heure) et l'écran \"zoo\", qui affiche l'état des six sondes de supervision du serveur, regroupées en quatre indicateurs : DNS, SSH, supervision elle-même, Internet.":"The dashboard is written in Python (RPLCD for the screen, requests for the APIs) and alternates two 5-second screens : the Pi-hole screen (number of queries, blocked queries, filtering percentage, time) and the \"zoo\" screen, which shows the state of the server's six monitoring probes, grouped into four indicators : DNS, SSH, monitoring itself, Internet.",

        "Le mot de passe administrateur n'est jamais écrit dans le code : il est chargé depuis un fichier d'environnement dédié, conformément à ma doctrine de gestion des secrets, applicable à tous mes scripts.":"The admin password is never hard-coded : it is loaded from a dedicated environment file, in line with my secrets management doctrine, applicable to all my scripts.",        

        //PROJET 6 : TABLEAU DE BORD PHYSIQUE POUR PI-HOLE (LCD ET LEDS) : FIAB PAR CONCEPTION :

        "Fiabilité par conception :":"Reliability by design :",

        "Chaque panne est un écran, pas un crash : si le Pi-hole ne répond pas, l'afficheur montre \"Pi-hole injoignable\" et réessaie au cycle suivant, sans jamais s'arrêter ; la session expirée est recâblée automatiquement.":"Every failure is a screen, not a crash : if Pi-hole does not answer, the display shows \"Pi-hole unreachable\" and retries on the next cycle, never stopping ; an expired session is re-established automatically.",

        "Le service systemd démarre après le réseau (After=network-online.target), est relancé en cas d'échec (Restart=on-failure) et activé au boot : après une coupure de courant, la maison se rallume et l'afficheur reprend sa garde tout seul, sans intervention.":"The systemd service starts after the network (After=network-online.target), is restarted on failure (Restart=on-failure) and enabled at boot : after a power outage, the house comes back up and the display resumes its watch on its own, with no intervention.",

        "Deux pièges de fabrication documentés pour la reconstruction, tous deux des illusions de contexte : d'abord, l'environnement Python doit être créé avec l'option --system-site-packages, faute de quoi les pilotes de broches du système (lgpio) restent invisibles depuis un venv isolé — un vestige du temps des LEDs, mais la règle vaut toujours pour tout montage qui touche au GPIO.":"Two manufacturing pitfalls documented for the rebuild, both context illusions : first, the Python environment must be created with the --system-site-packages option, otherwise the system's pin drivers (lgpio) stay invisible from an isolated venv — a leftover from the LED era, but the rule still holds for any build that touches the GPIO.",

        "Ensuite, le service systemd doit déclarer son WorkingDirectory vers le home, car systemd démarre les services depuis la racine, alors que les pilotes de bas niveau attendent leur point de rendez-vous au bon endroit : dans les deux cas, le test manuel réussit et seul le déploiement échoue, ce qui justifie ma doctrine de validation de bout en bout.":"Then, the systemd service must declare its WorkingDirectory pointing to the home directory, because systemd starts services from the root, while low-level drivers expect their meeting point in the right place : in both cases the manual test succeeds and only the deployment fails, which justifies my policy of end-to-end validation.",

        //PROJET 6 : TABLEAU DE BORD PHYSIQUE POUR PI-HOLE (LCD ET LEDS) : COMPETENCES :

        "Electronique de base (I2C, GPIO)":"Basic electronics (I2C, GPIO)",

        "Python (RPLCD, requests)":"Python (RPLCD, requests)",

        "API REST (authentification par session)":"REST API (session authentication)",

        "Systemd (service au boot, relance automatique)":"Systemd (service at boot, automatic restart)",

        "Gestion de secrets (fichier d'environnement dédié)":"Secrets management (dedicated environment file)",

        "Documentation technique et doctrine écrite":"Technical documentation and written security policy",

        //PROJET 6 : TABLEAU DE BORD PHYSIQUE POUR PI-HOLE (LCD) : ACQUIS CLES :

        "La doctrine \"chaque panne est un écran, pas un crash\" : un afficheur d'état doit survivre à tout ce qu'il surveille, et une coupure de courant doit se terminer par un afficheur qui reprend sa garde seul, sans qu'aucune main humaine n'intervienne.":"The \"every failure is a screen, not a crash\" doctrine : a status display must outlive everything it watches, and a power outage must end with a display standing its watch alone, without any human intervention.",

        //PROJET 7 : SUPERVISION DU RÉSEAU MAISON AVEC UPTIME KUMA : TITRE

        "PROJET 7 : DECEMBRE 2026":"7TH PROJECT : DECEMBER 2026",

        "SUPERVISION DU RÉSEAU AVEC UPTIME KUMA ET ÉCRAN D'ÉTAT SUR LE LCD":"NETWORK MONITORING WITH UPTIME KUMA AND STATUS SCREEN ON THE LCD",

        "Vigilance permanente, du capteur à l'afficheur":"Constant vigilance, from the probe to the display",

        //PROJET 7 : SUPERVISION DU RÉSEAU MAISON AVEC UPTIME KUMA : DEPLOIEMENT :

        "Déploiement d'un outil de supervision open source, sécurisation en profondeur de son accès, et extension du tableau de bord physique pour afficher l'état des sondes :":"Deployment of an open source monitoring tool, defense-in-depth hardening of its access, and extension of the physical dashboard to display the probe status :",

        "Un réseau filtrant, c'est bien ; savoir en permanence ce qui vit dedans, c'est mieux. J'ai déployé Uptime Kuma sur le Raspberry Pi du réseau, un outil de supervision open source qui interroge des sondes à intervalles réguliers et garde l'historique.":"A filtering network is good ; knowing at all times what is alive inside it is better. I deployed Uptime Kuma on the network's Raspberry Pi, an open source monitoring tool that probes services at regular intervals and keeps the history.",

        "Dans la foulée, j'ai étendu le tableau de bord physique existant (Projet 6) pour qu'il affiche aussi l'état des sondes : le LCD est devenu le tableau de bord complet de la maison.":"Right after, I extended the existing physical dashboard (Project 6) so it also displays the probe status : the LCD became the complete dashboard of the house.",

        //PROJET 7 : SUPERVISION DU RÉSEAU MAISON AVEC UPTIME KUMA : SIX SONDES ...

        "Six sondes pour les services essentiels :":"Six probes for the essential services :",

        "Le DNS du Pi-hole, sa console d'administration, les deux accès SSH (en LAN et via le tunnel VPN Tailscale), Uptime Kuma lui-même (une supervision qui ne se surveille pas ne surveille rien), et une sonde HTTP vers un site public, qui prouve que l'Internet global fonctionne au-delà de mon LAN.":"The Pi-hole DNS, its admin console, both SSH access points (LAN and through the Tailscale VPN tunnel), Uptime Kuma itself (monitoring that does not watch itself watches nothing), and an HTTP probe to a public website, which proves that the wider Internet works beyond my LAN.",

        "Une page de statut interne, intitulée \"zoo\", présente l'état des six sondes en un coup d'œil, sans exposer aucune donnée d'administration : une vitrine honnête du réseau, réservée au LAN et au tunnel VPN.":"An internal status page, called \"zoo\", shows the state of the six probes at a glance, without exposing any administration data : an honest window into the network, restricted to the LAN and the VPN tunnel.",

        //PROJET 7 : SUPERVISION DU RÉSEAU MAISON AVEC UPTIME KUMA : SECURITE EN COUCHES :

        "Sécurité en couches (défense en profondeur) :":"Layered security (defense in depth) :",

        "Uptime Kuma écoute uniquement en localhost : aucun port de supervision n'est exposé directement.":"Uptime Kuma only listens on localhost : no monitoring port is directly exposed.",

        "Un reverse proxy nginx est le seul chemin public : HTTPS imposé avec un certificat émis par ma propre autorité (mkcert), et le pare-feu ufw n'ouvre que les ports nécessaires.":"An nginx reverse proxy is the only public path : HTTPS enforced with a certificate issued by my own authority (mkcert), and the ufw firewall opens only the necessary ports.",

        "Depuis l'extérieur, l'accès passe par le VPN Tailscale : aucune porte n'est ouverte sur Internet.":"From outside, access goes through the Tailscale VPN : no door is left open to the internet.",

        //PROJET 7 : SUPERVISION DU RÉSEAU MAISON AVEC UPTIME KUMA : EXTENSION DE TABLEAU DE BORD PHYSIQUE :

        "Extension du tableau de bord physique :":"Extending the physical dashboard :",

        "L'écran existant n'a pas été remplacé, seulement complété : les écrans Pi-hole tournent comme avant, et un écran s'insère dans la rotation, cinq secondes chacun, montrant les sondes par groupes (Pih, SSH, Kum, Net) avec leur état UP ou DN.":"The existing screen was not replaced, only extended : the Pi-hole screens run as before, and a new screen joins the rotation, five seconds each, showing the probes grouped (Pih, SSH, Kum, Net) with their UP or DN status.",

        //PROJET 7 : SUPERVISION DU RÉSEAU MAISON AVEC UPTIME KUMA : DIAGNOSTIC :

        "Diagnostic d'API en production :":"Production API diagnosis :",

        "La route officielle de la page de statut a d'abord renvoyé un JSON bien formé, puis s'est mise à servir l'interface HTML de l'outil, sans cause identifiée (page publiée, aucune sonde en pause).":"The status page's official route first returned a well-formed JSON, then started serving the tool's HTML interface, with no identified cause (page published, no paused probe).",

        "Plutôt que de me battre avec une source capricieuse, j'ai changé de source : l'export Prometheus (/metrics), authentifié par une clé d'API dédiée, authentification Basic à nom d'utilisateur vide, doctrine documentée de l'outil.":"Rather than fighting an erratic source, I switched sources : the Prometheus export (/metrics), authenticated with a dedicated API key, Basic authentication with an empty username, the tool's documented method.",

        "La clé d'API est protégée comme le mot de passe administrateur : chargée depuis un fichier d'environnement dédié, jamais écrite dans le code ni passée sur la ligne de commande.":"The API key is protected like the admin password : loaded from a dedicated environment file, never written in the code or passed on the command line.",

        //PROJET 7 : SUPERVISION DU RÉSEAU MAISON AVEC UPTIME KUMA : FIABILITE :

        "Fiabilité et piège de parsing :":"Reliability and the parsing trap :",

        "La lecture des données a livré son propre piège : les noms des sondes contiennent des espaces (\"Pi-hole DNS (LAN)\"), et ma découpe des lignes au premier espace faisait passer tout le zoo en panne.":"Reading the data delivered its own trap : the probe names contain spaces (\"Pi-hole DNS (LAN)\"), and my line-splitting at the first space marked the whole zoo as down.",

        "Le correctif : couper sur l'accolade fermante, jamais sur un espace ; symptôme repéré en une ligne de journal (\"Zoo : 0\"), corrigé en dix minutes.":"The fix : split on the closing brace, never on a space ; symptom spotted in one log line (\"Zoo : 0\"), fixed in ten minutes.",

        "Validation de bout en bout : mise en pause volontaire d'une sonde dans l'outil, apparition du DN sur l'écran au cycle suivant, retour à UP après reprise, puis bascule du service systemd (arrêt, test manuel, redémarrage, journal vérifié).":"End-to-end validation : deliberately pausing a probe in the tool, watching the DN appear on the screen on the next cycle, back to UP after resuming, then cycling the systemd service (stop, manual test, restart, verified logs).",

        //PROJET 7 : SUPERVISION DU RÉSEAU MAISON AVEC UPTIME KUMA : COMPETENCES :

        "Supervision de services (sondes HTTP, DNS, port)":"Service monitoring (HTTP, DNS, port probes)",

        "Reverse proxy (nginx) et PKI maison (mkcert)":"Reverse proxy (nginx) and homemade PKI (mkcert)",

        "Pare-feu (ufw)":"Firewalling (ufw)",

        "VPN (Tailscale, accès distant)":"VPN (Tailscale, remote access)",

        "Diagnostic d'API en production":"Production API diagnosis",

        "Export Prometheus (/metrics) et authentification par clé d'API":"Prometheus export (/metrics) and API key authentication",

        "Tests de validation de bout en bout":"End-to-end validation testing",

        "Documentation technique et doctrine écrite":"Technical documentation and written security policy",

        //PROJET 7 : SUPERVISION DU RÉSEAU MAISON AVEC UPTIME KUMA : ACQUIS CLE :

        "Deux réflexes qui se valent : surveiller la supervision (la sonde qui surveille l'outil lui-même garantit que la vigilance ne s'endort pas), et rester souple sur la source de données : quand une route d'API devient capricieuse, le bon réflexe n'est pas de la forcer mais d'en changer, ici pour l'export Prometheus, validé par un test vivant (sonde en pause volontaire) plutôt qu'un affichage de UP décoratifs.":"Two equally valid reflexes : monitoring the monitoring (the probe that watches the tool itself guarantees that vigilance never sleeps), and staying flexible about the data source : when an API route turns erratic, the right reflex is not to force it but to switch, here to the Prometheus export, validated by a live test (a deliberately paused probe) rather than a display of decorative UPs.",

        // COMPETENCES GENERALES : 

        'COMPETENCES':'SKILLS',

        "Réseau et sécurité":"Network and Security",

        "Diagnostic et outils du métier":"Diagnostics and Professional Tools",

        "Développement et données":"Development and Data",

        "Bureautique et création":"Office Tools and Design",

        "Outils IA":"AI Tools",

    };

    // Créer l'objet inverse
    const reverseTranslations = {};
    for (const key in translations) {
        reverseTranslations[translations[key]] = key;
    }

    const dictionary = isTranslated ? reverseTranslations : translations;

    // Fonction pour traduire TOUS les nœuds texte récursivement
    function translateAllTextNodes(node) {
        // Si c'est un nœud texte
        if (node.nodeType === 3) {
        let text = node.textContent.trim();
        // Normaliser les espaces multiples
        text = text.replace(/\s+/g, ' ');
        
        if (text && dictionary[text]) {
            // Préserver les espaces originaux avant/après
            const leadingSpace = node.textContent.match(/^\s*/)[0];
            const trailingSpace = node.textContent.match(/\s*$/)[0];
            node.textContent = leadingSpace + dictionary[text] + trailingSpace;
        }
    }
        // Si c'est un élément, parcourir ses enfants
        else if (node.nodeType === 1) {
            // Ne pas traduire le bouton ni le nom
            if (node === button || node.classList.contains('NomPrenom')) {
                return;
            }
            
            // Parcourir tous les enfants
            node.childNodes.forEach(child => {
                translateAllTextNodes(child);
            });
        }
    }

    // Démarrer la traduction depuis le body
    translateAllTextNodes(document.body);

    // Changer le texte du bouton AVEC IMAGE DE DRAPEAU
    button.innerHTML = isTranslated 
        ? '<img src="PorfImages/Flag - England.png" alt="UK" width="20px" height="15px"> English' 
        : '<img src="PorfImages/Flag - France.svg.png" alt="FR" width="20px" height="15px"> Français';
    
    isTranslated = !isTranslated;
});