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
        
        // SECTIONS :

        'Bachelor Développeur Web': 'Developer Web Bachelor',
        'langages de programmation': 'programming languages',
        'BTS Services Informatiques aux Organisations': 'IT Services for Organizations BTS',
        'compétences': 'skills',
        'Développement Fullstack': 'Fullstack Development',
        'projets': 'projects',
        'Projet 1:':'1st project:',
        'développés': 'developed',
        'niveau de compétences': 'skill level',
        "D'autres projets": "Other projects",
        "progrès.": "progress.",
        'Langages utilisés :': 'Used languages :',
        'Points positifs :': 'Positive points :',
        'Points négatifs :': 'Negative points :',
        'TO DO LIST': 'TO DO LIST',
        'Fonctionnalités :': 'Features :',
        'TIC TAC TOE - En construction': 'TIC TAC TOE - Under construction',
        'COMPETENCES': 'SKILLS',
        'Maîtrise sur 5': 'Knowledge out of 5',
        'OUTILS INFORMATIQUES': 'COMPUTER TOOLS',
        'A VENIR': 'COMING SOON',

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

        'Projet 2:':'2nd project:',

        'Terminé': 'Complete',

        "Pour gérer tes tâches du quotidien avec facilité, encouragements et mignonnerie, quoi de mieux ?": "To manage your daily tasks easily, with encouragement and cuteness, what could be better ?",

        "Que ce soit pour le travail, les courses, ou même les projets personnels, elle est faite pour toi !": "Whether it's for work, shopping or even personal projects, it's made for you!",

        'Langages utilisés': 'Used languages',

        'Fonctionnalités': 'Features',

        '- Toutes les cases sont modifiables.': '- All boxes are editable.',

        '- Possibilité de cocher les tâches effectuées.': '- Possibility to check off completed tasks.',

        '- Possibilité de remettre le tableau à neuf.': '- Possibility to reset the table.',

        '- Anglais et Français disponibles.': '- English and French available.',

        '- Mode clair et mode sombre disponibles.': '- Light and dark mode available.',

        '- Félicitations si tâches effectuées.': '- Congratulations if tasks completed.',

        '- Rappels de tâches non remplies avant remise à zéro du tableau.': '- Reminders of uncompleted tasks before resetting the table.',

        //PROJET 3 : REFONTE SITE CAF :

        'Projet 3:':'3rd project:',

        'REFONTE DU SITE DE LA CAF':'CAF WEBSITE REDESIGN',

        "Format web terminé":"Web format complete",

        "Je ne trouvais pas le site de la CAF très ergonomique, j'ai donc décidé de le refaire à ma façon.": "I din't find the CAF website very user-friendly, so I decided to redo it my way.",

        '- Site plus ergonomique.': '- More user-friendly site.',

        '- Navigation plus fluide.': '- Smoother navigation.',
        
        '- Design plus moderne.': '- More modern design.',
        
        //PROJET 4 : ARCHITECTURE ET SECURISATION D'UN RESEAU LOCAL COMPLET :

        "Projet 4:":"4th project:",

        "ARCHITECTURE ET SÉCURISATION D'UN RÉSEAU LOCAL COMPLET":"ARCHITECTURE AND SECURITY OF A COMPLETE LOCAL NETWORK",

        "Maintenance permanente":"Ongoing maintenance",

        "Conception, audit et défense en profondeur d'un réseau domestique multi-machines :":"Design, audit and defense-in-depth of a multi-machine home network :",

        "Conception et administration complète d'un réseau local de 8 appareils hétérogènes (Linux Ubuntu, Fedora, Debian, iOS) autour d'un adressage maîtrisé : IP statiques et réservations DHCP par adresse MAC, afin de figer l'identité de chaque machine et de servir de fondation aux règles de pare-feu." : "Full design and administration of an 8-device heterogeneous local network (Ubuntu, Fedora, Debian, iOS) built on controlled addressing: static IPs and DHCP reservations by MAC address, in order to pin down the identity of each machine and provide the foundation for the firewall rules.",

        "Sécurité en couches (défense en profondeur) :":"Layered security (defense in depth) :",

        "Pare-feu ufw sur chaque machine, selon un principe de moindre privilège : les postes clients n'ont aucune règle entrante, les serveurs n'ouvrent que leurs ports de service, restreints au LAN ;":"UFW firewall on every machine following the principle of least privilege: client workstations have no inbound rules, servers only open their service ports, restricted to the LAN ;",

        "Filtrage sortant liste blanche sur le poste d'administration : chaque flux sortant est une exception explicite et documentée (DNS, NTP, HTTPS, SSH ciblé, tunnel VPN) ;":"Whitelist-based egress filtering on the administration workstation: every outbound flow is an explicit, documented exception (DNS, NTP, HTTPS, targeted SSH, VPN tunnel) ;",

        "Accès SSH durci et restreint par IP source (PermitRootLogin no, limitation des tentatives, fail2ban avec bannissement automatique) : seules deux machines d'administration désignées peuvent joindre les serveurs ;":"Hardened SSH access restricted by source IP (PermitRootLogin no, attempt rate limiting, fail2ban with automatic banning): only two designated administration machines can reach the servers ;",

        "Audit de sécurité système avec Lynis (248 tests) et durcissement du noyau via sysctl (11 paramètres kernel durcis) ; mises à jour de sécurité automatisées (unattended-upgrades) ;":"System security audit with Lynis (248 tests) and kernel hardening via sysctl (11 hardened kernel parameters); automated security updates (unattended-upgrades) ;",

        "Durcissement du Wi-Fi (WPS désactivé, WPA2-AES minimum) et doctrine documentée : la box garde la porte du LAN, le pare-feu garde chaque machine à l'intérieur.":"Wi-Fi hardening (WPS disabled, WPA2-AES minimum) and a documented security policy: the router guards the LAN's front door, the firewall guards each machine inside.",

        //PROJET 4 : ARCHITECTURE ET SECURISATION D'UN RESEAU LOCAL COMPLET : Compétences :

        "Adressage IP/plan d'adressage":"IP addressing / addressing plan",

        "Pare-feu (ufw/nftables)":"Firewalling (UFW/nftables)",

        "SSH durci":"Hardened SSH",

        "Audit de durcissement":"Hardened audit",

        "Documentation technique et doctrine écrite":"Technical documentation and written security policy",

        //PROJET 4 : ARCHITECTURE ET SECURISATION D'UN RESEAU LOCAL COMPLET : Acquis clé :

        "Acquis clé :":"Key takeaway :",

        "La discipline du diagnostic en entonnoir (DNS → ICMP → port → application), appliquée et documentée sur des incidents réels, comme une dérive DNS silencieuse découverte par relevé resolvectl alors que rien ne semblait en panne.":"The funnel-shaped diagnostic discipline (DNS → ICMP → port → application), applied and documented on real incidents, such as a silent DNS drift uncovered through a resolvectl survey while nothing appeared to be broken.",

        //PROJET 5 :  SERVEUR DNS FILTRANT PI-HOLE SUR RASPBERRY PI :

        "Projet 5 :":"5th project :",

        "SERVEUR DNS FILTRANT PI-HOLE SUR RASPBERRY PI":"FILTERING DNS SERVER PI-HOLE ON RASPBERRY PI",

        "Maintenance permanente":"Ongoing maintenance",

        "Déploiement et exploitation d'un serveur DNS filtrant sur Raspberry Pi 5 :":"Deployment and operation of a filtering DNS server on Raspberry Pi 5 :",

        "Le serveur DNS du projet 5 est un des rôles servis par le réseau du projet 4.":"The DNS server of the 5th project is one of the roles served by the network of the 4th project.",

        "Transformation d'un Raspberry Pi 5 en serveur DNS récursif filtrant pour l'ensemble du réseau local : résolution centralisée, blocage des domaines publicitaires et de tracking à la source, interface d'administration chiffrée.":"Turning a Raspberry Pi 5 into a filtering recursive DNS server for the entire local network: centralized resolution, ad and tracking domain blocking at the source, encrypted administration interface.",

        "Réalisation :":"Implementation :",

        "Installation et configuration de Pi-hole v6, résolveur amont verrouillé (Cloudflare), interface d'administration servie en HTTPS via certificat local (mkcert, PKI maison) ;":"Pi-hole v6 installation and configuration, locked upstream resolver (Cloudflare), administration interface served over HTTPS with a local certificate (mkcert, home PKI) ;",

        "Pare-feu minimaliste : seuls les ports de service (DNS 53, admin 443) sont ouverts, restreints au LAN ; SSH limité aux seules IP d'administration, avec fail2ban en protection anti-brute-force ;":"Minimal firewall: only the service ports (DNS 53, admin 443) are open, restricted to the LAN; SSH limited to the administration IPs only, with fail2ban as brute-force protection ;",

        "Sauvegarde et plan de reprise : export de configuration chiffré de bout en bout (Teleporter) répliqué vers un stockage cloud chiffré, procédure de reconstruction éprouvée en réel (reconstruction intégrale du serveur avec restauration de la doctrine documentée) ;":"Backup and recovery plan: end-to-end encrypted configuration export (Teleporter) replicated to encrypted cloud storage, a recovery procedure tested in a real incident (full server rebuild with restoration of the documented policy) ;",

        "Maintenance automatisée : mises à jour de sécurité Debian automatiques, script de mise à jour hebdomadaire planifié (cron) pour l'application elle-même ;":"Automated maintenance: automatic Debian security updates, a weekly scheduled update script (cron) for the application itself ;",

        "Nettoyage des interfaces : désactivation du Wi-Fi au profit d'un lien Ethernet unique (doctrine « un serveur fixe = une seule interface »).":"Interface cleanup: Wi-Fi disabled in favor of a single Ethernet link (policy: a fixed server has one network interface only).",

        //PROJET 5 :  SERVEUR DNS FILTRANT PI-HOLE SUR RASPBERRY PI : COMPETENCES : 

        "Compétences :":"Skills :",

        "DNS (zones, résolution, DHCP)":"DNS (zones, resolution, DHCP)",

        "Administration Debian/Raspberry Pi OS":"Debian / Raspberry Pi OS administration",

        "Pare-feu":"Firewall",

        "PKI locale (mkcert)":"Local PKI (mkcert)",

        "Sauvegarde/restauration":"Backup/restoration",

        "Planification (cron)":"Scheduling (cron)",

        "Documentation d'exploitation":"Operations documentation",

        //PROJET 5 :  SERVEUR DNS FILTRANT PI-HOLE SUR RASPBERRY PI : ACQUIS CLE : 

        "La doctrine de l'exploitation (pas seulement l'installation) : sauvegardes régulières, échéance de renouvellement de certificat tracée, rituels de vérification écrits. Un service se conçoit à l'installation, il se juge à sa reprise après panne.":"The discipline of operations (not just installation): regular backups, a tracked certificate renewal deadline, written verification routines. A service is designed at installation time, it is judged by its recovery after a failure.",

        //INCIDENT TECHNIQUE DE DECEMBRE 2026 :

        "INCIDENT TECHNIQUE DE DECEMBRE 2026 :":"TECHNICAL INCIDENT OF DECEMBER 2026 :",

        "MORT SOUDAINE DU SSD INTERNE DU MACBOOK AIR 2012":"SUDDEN DEATH OF THE INTERNAL SSD OF A 2012 MACBOOK AIR",

        "Incident résolu":"Incident resolved",

        "Diagnostic et reconstruction complète d'un poste après panne matérielle :":"Diagnosis and full rebuild of a workstation after hardware failure:",

        "Le SSD du poste d'administration est décédé soudainement : freezes répétés du système, puis certains fichiers corrompus pendant les copies de sauvegarde.":"The SSD of the administration workstation died suddenly: repeated system freezes, then corrupted files during backup copies.",

        "Achat du SSD compatible (Transcend JetDrive 520, 480 Go)":"Purchase of a compatible SSD (Transcend JetDrive 520, 480 GB)",

        "Flash d'Ubuntu 26.04 sur le JetDrive avec Balena Etcher depuis mon pc gaming sous Nobara.":"Ubuntu 26.04 flashed onto the JetDrive with Balena Etcher from my gaming PC running Nobara.",

        "Boot impossible sous Ubuntu 26.04.":"Boot failure under Ubuntu 26.04.",

        "Diagnostic méthodique mené cause par cause (alimentation, périphériques, média d'installation, enfin le disque via S.M.A.R.T.), avec un piège en chemin : un faux coupable identifié et écarté.":"Methodical diagnosis conducted cause by cause (power supply, peripherals, installation media, finally the disk via S.M.A.R.T.), with a trap along the way: a false culprit identified and ruled out.",

        "Compréhension du problème : l'ISO était trop récente pour le MacBook Air 2012. Nouveau flash d'Ubuntu 24.04 LTS sur le JetDrive (déjà booté parfaitement sur le SSD d'origine bien avant sa mort).":"Understanding the problem: the ISO was too recent for the 2012 MacBook Air. New flash of Ubuntu 24.04 LTS onto the JetDrive (a version already booted perfectly on the original SSD long before its death).",

        "Boot réussi en 2 minutes chrono.":"Successful boot in 2 minutes flat.",

        //INCIDENT TECHNIQUE DE DECEMBRE 2026 : REMISE EN SERVICE DE BOUT EN BOUT :

        "Remise en service de bout en bout :":"End-to-end restoration to service :",

        "Système vierge installé et doctrine de sécurité restaurée : pare-feu liste blanche sortante, SSH durci, durcissement noyau;":"Clean system installed and security policy restored: whitelist-based egress filtering, hardened SSH, kernel hardening;",

        "Inventaire logiciel reconstruit depuis la liste des paquets exportée avant l'incident (le réflexe de documentation qui paie);":"Software inventory rebuilt from the package list exported before the incident (the documentation habit that pays off);",

        "PKI locale restaurée depuis ses sauvegardes hors-site, chaîne de confiance validée vers les services internes.":"Local PKI restored from its off-site backups, chain of trust validated against internal services.",

        //INCIDENT TECHNIQUE DE DECEMBRE 2026 : ACQUIS CLE :

        "La documentation est une assurance-vie. L'incident a démontré que la doctrine écrite et les exports réguliers réduisent une panne totale à quelques heures de reconstruction guidée.":"Documentation is life insurance. The incident demonstrated that a written policy and regular exports reduce a total failure to a few hours of guided rebuild.",

        //PROJET 6 : TABLEAU DE BORD PHYSIQUE POUR PI-HOLE (LCD ET LEDS) : TITRE + CONCEP., CABLAGE, ... :

        "Projet 6 :":"6TH Project :",

        "TABLEAU DE BORD PHYSIQUE POUR PI-HOLE (LCD ET LEDS)":"PHYSICAL DASHBOARD FOR PI-HOLE (LCD AND LEDS)",

        "Observabilité permanente":"Permanent observability",

        "Conception, câblage et fiabilisation d'un afficheur physique pour le serveur DNS du réseau domestique :":"Design, wiring and hardening of a physical display for the home network's DNS server :",

        "Le serveur DNS filtrant Pi-hole tourne sur un Raspberry Pi 5 unique ; j'ai voulu que son état soit visible dans la pièce, sans ouvrir un navigateur.":"The Pi-hole filtering DNS server runs on a single Raspberry Pi 5; I wanted its status to be visible in the room, without opening a browser.",

        "L'afficheur est construit à partir du kit SunFounder Raphael :":"The display is built from the SunFounder Raphael kit :",

        "Un LCD 16 caractères sur 2 lignes en I2C (module PCF8574, adresse 0x27),":"A 16x2 character LCD over I2C (PCF8574 module, address 0x27)",

        "Trois LEDs sur les broches GPIO 17, 27 et 22 (verte = filtrage actif, jaune = répond mais ne bloque rien, suspect, rouge = injoignable).":"Three LEDs on GPIO pins 17, 27 and 22 (green = filtering active, yellow = responds but blocks nothing, suspicious, red = unreachable).",

        //PROJET 6 : TABLEAU DE BORD PHYSIQUE POUR PI-HOLE (LCD ET LEDS) : INT API ET AFFICHAGE :

        "Intégration API et affichage :":"API integration and display :",

        "Le tableau de bord est écrit en Python (RPLCD pour l'écran, gpiozero pour les LEDs, requests pour l'API) et interroge l'API de Pi-hole toutes les 30 secondes : nombre de requêtes, requêtes bloquées, pourcentage de filtrage, heure.":"The dashboard is written in Python (RPLCD for the screen, gpiozero for the LEDs, requests for the API) and queries the Pi-hole API every 30 seconds: request count, blocked count, filtering percentage, time.",

        "Le mot de passe administrateur n'est jamais écrit dans le code : il est chargé depuis un fichier d'environnement protégé (chmod 600), conformément à ma policy de secrets, doctrine applicable à tous mes scripts.":"The admin password is never hard-coded: it is loaded from a protected environment file (chmod 600), in line with my secrets policy, a doctrine that applies to all my scripts.",        

        //PROJET 6 : TABLEAU DE BORD PHYSIQUE POUR PI-HOLE (LCD ET LEDS) : FIAB PAR CONCEPTION :

        "Fiabilité par conception :":"Reliability by design :",

        "Chaque panne est un écran, pas un crash : si le Pi-hole ne répond pas, l'afficheur montre \"Pi-hole injoignable\" et réessaie au cycle suivant, sans jamais s'arrêter ; la session expirée est recâblée automatiquement.":"Every failure is a screen, not a crash: if Pi-hole does not answer, the display shows \"Pi-hole unreachable\" and retries on the next cycle, never stopping; an expired session is re-established automatically.",

        "Le service systemd démarre après le réseau (After=network-online.target), est relancé en cas d'échec (Restart=on-failure) et activé au boot : après une coupure de courant, la maison se rallume et l'afficheur reprend sa garde tout seul, sans intervention.":"The systemd service starts after the network (After=network-online.target), is restarted on failure (Restart=on-failure) and enabled at boot: after a power outage, the house comes back up and the display resumes its watch on its own, with no intervention.",

        "Deux pièges de fabrication documentés pour la reconstruction, tous deux des illusions de contexte : d'abord, l'environnement Python doit être créé avec l'option --system-site-packages, car gpiozero ne pilote pas les broches lui-même mais délègue à un pilote de fond (pin factory lgpio), invisible depuis un venv isolé, qui n'en embarque aucun.":"Two build traps documented for future rebuilds, both illusions of context: first, the Python environment must be created with the --system-site-packages option, because gpiozero does not drive the pins itself but delegates to a background pin factory (lgpio), invisible from an isolated venv that ships none.",

        "Ensuite, le service systemd doit déclarer son WorkingDirectory vers le home, car systemd démarre les services depuis la racine, alors que le pilote lgpio attend son point de rendez-vous au bon endroit : dans les deux cas, le test manuel réussit et seul le déploiement échoue, ce qui justifie ma doctrine de validation de bout en bout.":"Then, the systemd service must declare its WorkingDirectory to the home, because systemd starts services from the root, while the lgpio driver expects its rendezvous point in the right place: in both cases, the manual test succeeds and only the deployment fails, which is why I validate end to end.",

        //PROJET 6 : TABLEAU DE BORD PHYSIQUE POUR PI-HOLE (LCD ET LEDS) : COMPETENCES :

        "Électronique de base (I2C, GPIO, LED et résistance)":"Basic electronics (I2C, GPIO, LED and resistor)",

        "Python (RPLCD, gpiozero, requests)":"Python (RPLCD, gpiozero, requests)",

        "API REST (authentification par session)":"REST API (session authentication)",

        "Systemd (service au boot, relance automatique)":"Systemd (boot service, automatic restart)",

        "Gestion de secrets (fichier d'environnement chmod 600)":"Secrets management (chmod 600 environment file)",

        "Documentation technique et doctrine écrite":"Technical documentation and written doctrine",

        //PROJET 6 : TABLEAU DE BORD PHYSIQUE POUR PI-HOLE (LCD ET LEDS) : ACQUIS CLES :

        "La doctrine \"chaque panne est un écran, pas un crash\" : un afficheur d'état doit survivre à tout ce qu'il surveille, et une coupure de courant doit se terminer par un afficheur qui reprend sa garde seul, sans qu'aucune main humaine n'intervienne.":"The \"every failure is a screen, not a crash\" doctrine: a status display must outlive everything it watches, and a power outage must end with a display standing its watch alone, with no human hand involved.",

        // COMPETENCES GENERALES : 

        'Compétences':'Skills',

        "Réseau et sécurité":"Network and Security",

        "Diagnostic et outils du métier":"Diagnostics and Professional Tools",

        "Développement et données":"Development and Data",

        "Bureautique et création":"Office Tools and Design",

        "Outils IA":"IA tools",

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