//VARIABLES DES BOUTONS DU FORMULAIRE DE CONTACT
const BoutonContact = document.querySelector('.BoutonContact');
const PopUp = document.querySelector('.PopUp');
const Fermer = document.querySelector('.Fermer');
const FormulaireContact = document.querySelector('.FormulaireContact')

//OUVRIR POP UP DE CONTACT
BoutonContact.addEventListener('click', () => {
   PopUp.style.display = 'block'; 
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
    const mailtoLink = `mailto:elise.degardin.mtd@proton.me?body=${encodeURIComponent(
        `Nom: ${nom}\nPrénom: ${prenom}\nEmail: ${email}\n\nMessage:\n${message}`
    )}`;
    
    // Ouvrir le client mail
    window.location.href = mailtoLink;
    
    // Fermer la pop-up et réinitialiser le formulaire
    PopUp.style.display = 'none';
    FormulaireContact.reset();

});

//VARIABLES TRADUCTION FRANCAIS/ANGLAIS
const button = document.querySelector('.English');
let isTranslated = false;

//ACTIONS DU BOUTON DE TRADUCTION
button.addEventListener('click', function() {
    const translations = {
        // Header
        'English': 'Français',

        //Me Contacter
        "Pour me contacter,": "To contact me",
        "c'est ici !": "it's here !",
        'Nom :': 'Last name :',
        'Prénom :': 'First name :',
        'Email :': 'Email :',
        'Message :': 'Message :',
        'Envoyer': 'Send',
        
        // Sections
        'Me contacter':'Contact me',
        'Bachelor Développeur Web': 'Developer Web Bachelor',
        'langages de programmation': 'programming languages',
        'BTS Services Informatiques aux Organisations': 'IT Services for Organizations BTS',
        'de manière autodidacte': 'in a self-taught way',
        'compétences': 'skills',
        'Développement Fullstack': 'Fullstack Development',
        'projets': 'projects',
        'Projet 1:':'1st project:',
        'Projet 2:':'2nd project:',
        'Projet 3:':'3rd project:',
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
        'Bienvenue sur mon portfolio !': 'Welcome on my portfolio !',
        "Je m'appelle Elise et j'entre en": "My name is Elise and I'm entering a",
        "formation Administrateur Systèmes et Réseaux": "Systems and Network Administrator training program",
        "en Janvier qui nécessite un": "in January and requiring a", 
        "stage de 6 mois": "6 months internship",
        "à partir de Juin 2027.":"from June 2027.",

        "J'ai commencé à programmer lors de mon début de formation en":"I started programming during my formation in",
        "puis j'ai continué mon apprentissage en tant qu'autodidacte. Je continue d'utiliser": "then I continued to learn as a self-taught learner. I'm still using",
        "pour mon portfolio et mes projets accessibles directement dessus.":"on my portfolio and my projects accessibles directly on it.",

        "A la suite de la montée de l'IA dans la programmation, et ainsi pour aller dans un domaine tech qui me va mieux, je continue dans le":"Following the rise of AI in programming and to suit me better professionnaly, I continue in the",
        "domaine de l'administration systèmes et réseaux":"Systems and Network Administration domain",

        "J'administre et sécurise":"I administer and secure",
        "mon propre réseau local":"my own local network",
        "à la maison, programmé":"at home, programmed",
        "Pi-hole sur un Raspberry Pi 5":"Pi-hole on a 5th Raspberry Pi",
        ", et":", and",
        "je bidouille des périphériques et composants électroniques":"I tinker with electronical computer devices and components",
        "dès que j'ai du temps libre.":"as soon as I have free time.",

        "Si besoin, vous pouvez me contacter par mail via le formulaire de contact.":"If needed, you can contact me throught my contact form.",

        'Bonne visite !': 'Enjoy your visit !',
        'Vous pouvez aussi me suivre sur :': 'You can also follow me on :',
        'et': 'and',
        
        // Projets
        'MES PROJETS :': 'MY PROJECTS :',
        'CE QUE J\'UTILISE :':'WHAT I\'M USING :',
        
        // ToDoList
        'TO DO LIST - Terminé': 'TO DO LIST - Complete',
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

        //REFONTE SITE CAF
        'REFONTE DU SITE DE LA CAF - En construction':'CAF WEBSITE REDESIGN - Under construction',
        "Je ne trouvais pas le site de la CAF très ergonomique, j'ai donc décidé de le refaire à ma façon.": "I din't find the CAF website very user-friendly, so I decided to redo it my way.",
        '- Site plus ergonomique.': '- More user-friendly site.',
        '- Navigation plus fluide.': '- Smoother navigation.',
        '- Design plus moderne.': '- More modern design.',
        
        // Compétences
        'Compétences':'Skills',
        'Dans différents projets (Portfolio, Pipounes Création, ToDoList, Refonte Site Caf).': 'In various projects (Portfolio, Pipounes Création, ToDoList, Refonte Site Caf).',
        'Dans différents projets (Portfolio, ToDoList, Refonte Site Caf).': 'In various projects (Portfolio, ToDoList, Refonte Site Caf).',
        'Appris en autodidacte.': 'Self-taught.',
        'Appris en autodidacte.': 'Self-taught.',
        'Quelques bases apprises en BTS SIO puis en autodidacte.': 'Some basics learned in BTS SIO then self-taught.',
        
        // Outils
        'Outils informatiques':'Tech tools',
        'Coder mes projets.': 'To code my projects.',
        'Apprendre différents langages de programmation.': 'To learn different programming languages.',
        'Créer/modifier divers documents, bases de données futures.': 'To create/modify various documents, future databases.',
        'Suivre des développeurs et partager mes projets.': 'To follow developers and share my projects.',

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