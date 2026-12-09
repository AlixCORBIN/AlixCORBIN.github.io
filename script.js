/* =========================================
   0. TRADUCTIONS / TRANSLATIONS
   ========================================= */
let currentLang = localStorage.getItem('lang') || 'fr';

const T = {
    fr: {
        'intro.hello':    'BONJOUR, JE SUIS <span class="highlight">ALIX CORBIN</span>, APPRENTI DÉVELOPPEUR.',
        'intro.inspired': 'CE PORTFOLIO EST UNE RÉINTERPRÉTATION DU MENU DE LA WII, GRANDEMENT INSPIRÉE PAR LE TRAVAIL DE <span class="highlight">TOBIAS ECHENIQUE</span>.',
        'intro.wip':      ic('AlertTriangle') + ' VEUILLEZ NOTER QUE CE SITE EST ACTUELLEMENT <span class="highlight" style="text-decoration: underline;">EN COURS DE CONSTRUCTION</span>.<br>IL ÉVOLUE CONSTAMMENT, ALORS N\'HÉSITEZ PAS À REVENIR RÉGULIÈREMENT POUR DÉCOUVRIR LES NOUVEAUTÉS\u00a0!',
        'intro.click':    'Cliquer pour continuer',
        'footer.title':   'Portfolio Alix CORBIN',
        'overlay.menu':   'Menu Wii',
        'contact.role':   'Étudiant BUT Informatique — Laval',
        'dm.hint':        ic('Moon') + ' Dark Mode — NOUVEAU\u00a0!',
        'overlay.start':  'Démarrer',
        'overlay.soon':   'Bientôt\u2026',
        'overlay.cv':     'Voir mon CV',
    },
    en: {
        'intro.hello':    'HELLO, I AM <span class="highlight">ALIX CORBIN</span>, APPRENTICE DEVELOPER.',
        'intro.inspired': 'THIS PORTFOLIO IS A REINTERPRETATION OF THE WII MENU, GREATLY INSPIRED BY THE WORK OF <span class="highlight">TOBIAS ECHENIQUE</span>.',
        'intro.wip':      ic('AlertTriangle') + ' PLEASE NOTE THAT THIS SITE IS CURRENTLY <span class="highlight" style="text-decoration: underline;">UNDER CONSTRUCTION</span>.<br>IT IS CONSTANTLY EVOLVING, SO FEEL FREE TO COME BACK REGULARLY TO DISCOVER NEW FEATURES!',
        'intro.click':    'Click to continue',
        'footer.title':   "Alix CORBIN\u2019s Portfolio",
        'overlay.menu':   'Wii Menu',
        'contact.role':   'Computer Science Student — Laval',
        'dm.hint':        ic('Moon') + ' Dark Mode — NEW!',
        'overlay.start':  'Start',
        'overlay.soon':   'Coming soon\u2026',
        'overlay.cv':     'View my CV',
    }
};

function t(key) {
    return (T[currentLang] && T[currentLang][key] !== undefined)
        ? T[currentLang][key]
        : (T.fr[key] || key);
}

function applyTranslations(lang) {
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (T[lang] && T[lang][key] !== undefined) el.innerHTML = T[lang][key];
    });
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.toggle('lang-active', btn.dataset.lang === lang);
    });
    document.documentElement.lang = lang;
}

function setLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('lang', lang);
    weatherCache = null;   // la description météo dépend de la langue
    weatherError = false;
    forecastCache = null;
    applyTranslations(lang);
    renderGrid();
    if (activeCard) renderOverlayContent(activeCard._channelData);
    sbPost('increment_preference', { p_event: 'lang_' + lang });
}

/* =========================================
   1. DONNÉES DES CHAÎNES
   ========================================= */
const CHANNELS = [
    {
        title: "Moi", titleEn: "Me",
        icon: "User",
        cardLabel: "Moi", cardLabelEn: "Me",
        link: "https://cvdesignr.com/p/69ac5851a54b9",
        type: "moi"
    },
    {
        title: "Profil Pro", titleEn: "Pro Profile",
        icon: "Card",
        cardLabel: "Profil Pro", cardLabelEn: "Pro Profile",
        cardBgColor: "#0d0f1a",
        cardGradient: "linear-gradient(135deg, rgba(13,15,26,0.6), rgba(108,92,231,0.12))",
        cardLabelColor: "#a78bfa",
        cardLabelShadow: "0 0 12px rgba(108,92,231,0.6)",
        desc: "Mon profil professionnel, mis à jour au S5 avec l'alternance : missions souhaitées, compétences tracées, parcours argumenté.",
        descEn: "My professional profile, updated in S5 with the apprenticeship: desired missions, tracked skills, argued path.",
        link: "profil/index.html",
        type: "profil",
        overlayTitle: "MON PROFIL PRO", overlayTitleEn: "MY PRO PROFILE",
        overlayTitleSize: "2.2rem",
        overlayTitleLetterSpacing: "2px",
        overlayColor: "#a78bfa",
        overlayTitleShadow: "0 0 20px rgba(108,92,231,0.6)",
        overlayBgOpacity: 0.15
    },
    {
        title: "BUT Informatique", titleEn: "CS Bachelor",
        icon: "GraduationHat",
        cardLabel: "BUT Info", cardLabelEn: "CS Degree",
        bg: "assets/but_bg.webp",
        cardBgOpacity: 0.7,
        desc: "Compétences, Projets & Parcours.<br>Découvre le détail de ma formation et mon évolution.",
        descEn: "Skills, Projects & Path.<br>Discover my training details and evolution.",
        link: "BUT/index.html",
        type: "image-bg",
        overlayTitle: "BUT INFORMATIQUE", overlayTitleEn: "CS BACHELOR'S DEGREE",
        overlayTitleSize: "2.5rem",
        overlayTitleLetterSpacing: "2px",
        overlayColor: "#4ac0e0",
        overlayBgOpacity: 0.4
    },
    {
        title: "Casino", titleEn: "Casino",
        bg: "assets/casino_bg.webp",
        link: "jeux/index.html",
        type: "blackjack"
    },
    {
        title: "Mii", titleEn: "Mii",
        icon: "Emoji",
        cardLabel: "Mii", cardLabelEn: "Mii",
        link: "mii/index.html",
        type: "mii"
    },
    {
        title: "Culture",
        icon: "Play",
        cardLabel: "Culture", cardLabelEn: "Culture",
        bg: "assets/culture_bg.webp",
        cardBgOpacity: 0.6,
        desc: "Cinéma, Séries & Réflexions.<br>Découvre mes analyses et les leçons que j'en tire.",
        descEn: "Cinema, TV Series & Reflections.<br>Discover my analyses and lessons learned.",
        link: "culture/index.html",
        type: "image-bg",
        overlayTitle: "CULTURE G", overlayTitleEn: "GENERAL CULTURE",
        overlayTitleSize: "3rem",
        overlayTitleLetterSpacing: "3px",
        overlayColor: "white",
        overlayBgOpacity: 0.5
    },
    {
        title: "Arduino",
        icon: "Code",
        cardLabel: "Arduino", cardLabelEn: "Arduino",
        bg: "assets/arduino_bg.webp",
        cardBgOpacity: 0.7,
        desc: "Prototypage électronique & C++.<br>Un projet terminé et plusieurs en développement.",
        descEn: "Electronic prototyping & C++.<br>One completed project and several in development.",
        link: "arduino/index.html",
        type: "image-bg",
        overlayTitle: "LABO ARDUINO", overlayTitleEn: "ARDUINO LAB",
        overlayTitleSize: "3rem",
        overlayTitleLetterSpacing: "2px",
        overlayColor: "white",
        overlayTitleShadow: "0 0 10px #00979d",
        overlayBgOpacity: 0.5
    },
    {
        title: "Projets IHM", titleEn: "HMI Projects",
        icon: "Palette",
        cardLabel: "IHM", cardLabelEn: "HMI",
        bg: "assets/IHMHome.png",
        cardBgOpacity: 0.45,
        cardBgColor: "#080d1a",
        cardGradient: "linear-gradient(135deg, rgba(8,13,26,0.5), rgba(0,168,204,0.1))",
        cardLabelColor: "#00d4ff",
        cardLabelShadow: "0 0 12px rgba(0,212,255,0.6)",
        desc: "Travaux sur les Interfaces Homme-Machine, notamment le contrôle complet du robot Roomba via une tablette.",
        descEn: "Work on Human-Machine Interfaces, including full control of the Roomba robot via a tablet.",
        link: "ihm/index.html",
        type: "ihm",
        overlayTitle: "PROJETS IHM", overlayTitleEn: "HMI PROJECTS",
        overlayTitleSize: "3rem",
        overlayTitleLetterSpacing: "2px",
        overlayColor: "#00d4ff",
        overlayTitleShadow: "0 0 20px rgba(0,212,255,0.5)",
        overlayGradient: "linear-gradient(135deg, rgba(8,13,26,0.85), rgba(0,168,204,0.15))",
        overlayBgOpacity: 0.25
    },
    {
        title: "Projet Jeu", titleEn: "Game Project",
        icon: "Ghost",
        cardLabel: "GlouGlou", cardLabelEn: "GlouGlou",
        bg: "assets/jeu_bg.webp",
        cardBgOpacity: 0.6,
        cardLabelColor: "white",
        cardLabelShadow: "0 0 10px rgba(0,0,0,1)",
        desc: "Développement d'une application mobile festive.<br>Questions, votes, défis et distribution de gorgées entre amis.",
        descEn: "Development of a festive mobile app.<br>Questions, votes, challenges and drinks between friends.",
        type: "construction",
        overlayTitle: "GLOUGLOU", overlayTitleEn: "GLOUGLOU",
        overlayColor: "#f1c40f",
        overlayBgOpacity: 0.4
    },
    {
        title: "Récompenses", titleEn: "Awards",
        icon: "Crown",
        cardLabel: "Récompenses", cardLabelEn: "Awards",
        type: "awards"
    },
    {
        title: "Stage", titleEn: "Internship",
        icon: "GraduationHat",
        cardLabel: "Stage", cardLabelEn: "Internship",
        cardBgColor: "#080c14",
        cardGradient: "linear-gradient(135deg, rgba(8,12,20,0.6), rgba(251,191,36,0.08))",
        cardLabelColor: "#fbbf24",
        cardLabelShadow: "0 0 12px rgba(251,191,36,0.5)",
        desc: "26 candidatures, 15 refus, 1 obtenu — la démarche complète de recherche de stage chez Faure Herman.",
        descEn: "26 applications, 15 rejections, 1 offer — the full internship search journey at Faure Herman.",
        link: "stage/index.html",
        type: "stage",
        overlayTitle: "STAGE", overlayTitleEn: "INTERNSHIP",
        overlayColor: "#fbbf24",
        overlayTitleShadow: "0 0 20px rgba(251,191,36,0.5)",
        overlayBgOpacity: 0.18
    },
    {
        title: "Alternance", titleEn: "Apprenticeship",
        icon: "Gears",
        cardLabel: "Alternance", cardLabelEn: "Apprenticeship",
        cardBgColor: "#0A2540",
        cardGradient: "linear-gradient(135deg, rgba(10,37,64,0.55), rgba(0,145,213,0.14))",
        cardLabelColor: "#0091D5",
        cardLabelShadow: "0 0 12px rgba(0,145,213,0.6)",
        desc: "Alternant développeur chez Faure Herman : application industrielle full-stack pour un banc de test de turbines.",
        descEn: "Apprentice developer at Faure Herman: full-stack industrial application for a turbine test bench.",
        link: "alternance/index.html",
        type: "alternance",
        overlayTitle: "ALTERNANCE — FAURE HERMAN", overlayTitleEn: "APPRENTICESHIP — FAURE HERMAN",
        overlayColor: "#0091D5",
        overlayTitleShadow: "0 0 20px rgba(0,145,213,0.5)",
        overlayBgOpacity: 0.18
    },
    {
        title: "Écri+", titleEn: "Écri+",
        icon: "Pen",
        cardLabel: "Écri+", cardLabelEn: "Écri+",
        cardBgColor: "#0a1a0f",
        cardGradient: "linear-gradient(135deg, rgba(10,26,15,0.5), rgba(34,197,94,0.1))",
        cardLabelColor: "#4ade80",
        cardLabelShadow: "0 0 12px rgba(34,197,94,0.5)",
        cardScore: 670,
        desc: "Application de maîtrise de la langue française — exercices quotidiens d'orthographe, grammaire et vocabulaire.",
        descEn: "French language mastery app — daily spelling, grammar and vocabulary exercises.",
        type: "ecrip",
        overlayTitle: "ÉCRI+", overlayTitleEn: "ÉCRI+",
        overlayColor: "#4ade80",
        overlayTitleShadow: "0 0 20px rgba(34,197,94,0.6)",
        overlayBgOpacity: 0.12
    },
    {
        title: "Météo", titleEn: "Weather",
        icon: "Sun",
        cardLabel: "Météo", cardLabelEn: "Weather",
        type: "meteo"
    },
    {
        title: "Statistiques", titleEn: "Statistics",
        icon: "Pie",
        cardLabel: "Stats", cardLabelEn: "Stats",
        bg: null,
        cardBgColor: "#080c14",
        cardGradient: "linear-gradient(135deg, rgba(8,12,20,0.6), rgba(34,211,238,0.08))",
        cardLabelColor: "#22d3ee",
        cardLabelShadow: "0 0 12px rgba(34,211,238,0.5)",
        desc: "Visites, chaînes les plus ouvertes, préférences, sessions de blackjack — toutes les données en temps réel.",
        descEn: "Visits, most opened channels, preferences, blackjack sessions — all data in real time.",
        link: "stats/index.html",
        type: "stats",
        overlayTitle: "STATISTIQUES", overlayTitleEn: "STATISTICS",
        overlayTitleSize: "3rem",
        overlayTitleLetterSpacing: "3px",
        overlayColor: "#22d3ee",
        overlayTitleShadow: "0 0 20px rgba(34,211,238,0.5)",
        overlayBgOpacity: 0.15
    },
    {
        title: "Groupe Générator", titleEn: "Group Generator",
        icon: "Grid",
        cardLabel: "Groupe Générator", cardLabelEn: "Group Generator",
        link: "groupes/index.html",
        type: "groupes"
    },
    {
        title: "TicTacToe",
        link: "assets/tictactoe_alixCorbin.zip",
        type: "tictactoe"
    }
];

// Mise en page téléphone : petit écran OU téléphone tactile en portrait
// (le mode "Version pour ordinateur" de Chrome mobile annonce ~980px de large)
function isPhoneLayout() {
    return window.innerWidth <= 600 ||
        window.matchMedia('(pointer: coarse) and (orientation: portrait) and (max-width: 1100px)').matches;
}
document.body.classList.toggle('phone', isPhoneLayout());

// Calcule les pages selon le viewport
// Mobile (≤768px) : 8 chaînes par page (grille 2×4)
// Desktop         : 12 chaînes par page (grille 4×3)
function computeActivePAGES() {
    const perPage = (window.innerWidth <= 768 || isPhoneLayout()) ? 8 : 12;
    const result  = [];
    for (let i = 0; i < CHANNELS.length; i += perPage) {
        result.push(CHANNELS.slice(i, i + perPage));
    }
    result.push([]); // page vide supplémentaire
    return result;
}

let activePAGES = computeActivePAGES();
let currentPage = 0;

// Nombre de slots par page selon le viewport
function getSlotsPerPage() {
    return (window.innerWidth <= 768 || isPhoneLayout()) ? 8 : 12;
}

/* =========================================
   2. SÉLECTION DES ÉLÉMENTS DU DOM & AUDIO
   ========================================= */
const introScreen  = document.getElementById('intro-screen');
const gridWrapper  = document.getElementById('grid-wrapper');
const bgMusic      = document.getElementById('bg-music');

const overlay = document.getElementById('full-overlay');
const overlayContentBox = document.querySelector('.overlay-content');
const startBtn = document.getElementById('start-btn-action');
const mainFooter = document.getElementById('main-footer');

let activeCard = null;

// Désactive le zoom hover sur mobile (touch)
if ('ontouchstart' in window) {
    document.documentElement.style.setProperty('--hover-scale', '1');
}

const sfxClick1 = new Audio('assets/wiiClickChanel1.mp3');
const sfxClick2 = new Audio('assets/wiiClickChanel2.mp3');
const sfxStart  = new Audio('assets/wiiButtonPopUp.mp3');
const sfxBack   = new Audio('assets/wiibackmenu.mp3');

sfxClick1.volume = 0.6;
sfxClick2.volume = 0.5;
sfxStart.volume  = 0.7;
sfxBack.volume   = 0.7;
sfxClick2.loop   = false;

/* =========================================
   3. GESTION DU SON
   ========================================= */
let soundTimeout = null;

function playChannelSequence() {
    sfxClick1.currentTime = 0;
    sfxClick1.play().catch(e => console.warn("Audio bloqué:", e));
    if (soundTimeout) clearTimeout(soundTimeout);
    soundTimeout = setTimeout(() => {
        if (overlay.style.display === 'flex') {
            sfxClick2.currentTime = 0;
            sfxClick2.play().catch(e => console.warn("Audio 2 bloqué:", e));
        }
    }, 50);
}

function stopChannelSequence() {
    if (soundTimeout) clearTimeout(soundTimeout);
    sfxClick1.pause(); sfxClick1.currentTime = 0;
    sfxClick2.pause(); sfxClick2.currentTime = 0;
}

function playStartSound() {
    sfxStart.currentTime = 0;
    sfxStart.play().catch(e => console.warn("Audio Start bloqué:", e));
}

/* =========================================
   4. GÉNÉRATION DE LA GRILLE
   ========================================= */
function createChannelEl(data, index) {
    // Chaînes redessinées style Wii (channels-wii.js)
    const wiiCard = createWiiCard(data);
    if (wiiCard) return wiiCard;
    if (data.type === 'moi') return createWiiPhotoCard(data, 'assets/alix-corbin.jpg', 'Alix Corbin', 'wii-photo--moi');
    if (data.type === 'ihm') return createWiiPhotoCard(data, data.bg, (currentLang === 'en' && data.cardLabelEn) ? data.cardLabelEn : data.cardLabel);

    const div = document.createElement('div');
    div.className = 'channel';
    div._channelData = data;
    div.onclick = () => zoomChannel(div);
    div.setAttribute('role', 'button');
    div.tabIndex = 0;
    div.setAttribute('aria-label', (currentLang === 'en' && data.titleEn) ? data.titleEn : data.title);

    if (data.type === 'moi') {
        div.innerHTML = `
            <div class="channel-inner moi-card-inner">
                <img src="assets/alix-corbin.jpg" class="ch-bg" style="opacity:0.55;">
                <div class="ch-gradient" style="background:linear-gradient(to top, rgba(10,10,30,0.85) 0%, rgba(10,10,30,0.2) 60%, transparent 100%)"></div>
                <div class="moi-card-info">
                    <div class="moi-card-name">Alix Corbin</div>
                    <div class="moi-card-tag">${ic('Code')} Développeur</div>
                </div>
            </div>`;
        return div;
    }

    if (data.type === 'blackjack') {
        const img = document.createElement('img');
        img.src = data.bg;
        img.alt = data.title;
        img.className = 'ch-fullimg';
        div.appendChild(img);
        return div;
    }

    if (data.type === 'tictactoe') {
        div.innerHTML = `
            <div class="channel-inner">
                <img src="assets/tictactoe.webp" class="ch-fullimg" alt="Morpion">
            </div>`;
        return div;
    }

    if (data.type === 'awards') {
        const label = (currentLang === 'en' && data.cardLabelEn) ? data.cardLabelEn : data.cardLabel;
        const sub   = currentLang === 'en' ? '3 prizes' : '3 prix';
        div.innerHTML = `
            <div class="channel-inner awards-card-inner">
                <img src="assets/recompense.webp" class="ch-bg awards-card-bg" alt="">
                <div class="awards-card-overlay"></div>
                <div class="awards-trophy">${ic('Crown')}</div>
                <h2 class="ch-label awards-card-label">${label}</h2>
                <div class="awards-count">${sub}</div>
            </div>`;
        return div;
    }

    if (data.type === 'meteo') {
        const label = (currentLang === 'en' && data.cardLabelEn) ? data.cardLabelEn : data.cardLabel;
        div.innerHTML = `
            <div class="channel-inner meteo-card-inner">
                <img src="assets/meteo.webp" class="ch-bg meteo-card-bg" alt="">
                <div class="meteo-card-overlay"></div>
                <div class="meteo-card-icon" id="meteo-card-icon">${ic('Sun')}</div>
                <h2 class="ch-label meteo-card-label">${label}</h2>
                <div class="meteo-card-sub" id="meteo-card-sub">--°</div>
            </div>`;
        return div;
    }

    if (data.type === 'stats') {
        const label = (currentLang === 'en' && data.cardLabelEn) ? data.cardLabelEn : data.cardLabel;
        div.innerHTML = `
            <div class="channel-inner stats-card-inner" style="background:#080c14">
                <img src="assets/stats_bg.webp" class="ch-bg" style="opacity:0.25;object-fit:cover;">
                <div class="ch-gradient" style="background:linear-gradient(135deg,rgba(8,12,20,0.5),rgba(34,211,238,0.08))"></div>
                <span class="ch-emoji">${ic('Pie')}</span>
                <h2 class="ch-label" style="color:#22d3ee;text-shadow:0 0 12px rgba(34,211,238,0.5)">${label}</h2>
                <div class="stats-card-bars">
                    <div class="stats-bar" style="height:60%"></div>
                    <div class="stats-bar" style="height:35%"></div>
                    <div class="stats-bar" style="height:80%"></div>
                    <div class="stats-bar" style="height:50%"></div>
                    <div class="stats-bar" style="height:95%"></div>
                    <div class="stats-bar" style="height:40%"></div>
                    <div class="stats-bar" style="height:70%"></div>
                </div>
            </div>`;
        return div;
    }

    if (data.type === 'profil') {
        const label = (currentLang === 'en' && data.cardLabelEn) ? data.cardLabelEn : data.cardLabel;
        div.innerHTML = `
            <div class="channel-inner" style="background:#0d0f1a">
                <div class="ch-gradient" style="background:linear-gradient(135deg,rgba(13,15,26,0.4),rgba(108,92,231,0.18))"></div>
                <span class="ch-emoji">${ic('Card')}</span>
                <h2 class="ch-label" style="color:#a78bfa;text-shadow:0 0 12px rgba(108,92,231,0.6)">${label}</h2>
                <div style="position:absolute;bottom:10px;left:50%;transform:translateX(-50%);display:flex;gap:4px;white-space:nowrap">
                    <span style="font-size:0.6rem;font-weight:700;padding:2px 7px;border-radius:8px;background:rgba(108,92,231,0.18);color:#a78bfa">S5</span>
                    <span style="font-size:0.6rem;font-weight:700;padding:2px 7px;border-radius:8px;background:rgba(74,192,224,0.15);color:#4ac0e0">Full-Stack</span>
                </div>
            </div>`;
        return div;
    }

    if (data.type === 'ecrip') {
        const label = (currentLang === 'en' && data.cardLabelEn) ? data.cardLabelEn : data.cardLabel;
        const scoreLbl = currentLang === 'en' ? 'pts' : 'pts';
        div.innerHTML = `
            <div class="channel-inner" style="background:#0a1a0f">
                <div class="ch-gradient" style="background:linear-gradient(135deg,rgba(10,26,15,0.4),rgba(34,197,94,0.14))"></div>
                <span class="ch-emoji">${ic('Pen')}</span>
                <h2 class="ch-label" style="color:#4ade80;text-shadow:0 0 12px rgba(34,197,94,0.5)">${label}</h2>
                <div style="position:absolute;bottom:10px;left:50%;transform:translateX(-50%);white-space:nowrap">
                    <span style="font-size:0.65rem;font-weight:700;padding:2px 9px;border-radius:8px;background:rgba(34,197,94,0.15);color:#4ade80;border:1px solid rgba(34,197,94,0.3)">${ic('Star')} ${data.cardScore} ${scoreLbl}</span>
                </div>
            </div>`;
        return div;
    }

    if (data.type === 'stage') {
        const label = (currentLang === 'en' && data.cardLabelEn) ? data.cardLabelEn : data.cardLabel;
        div.innerHTML = `
            <div class="channel-inner" style="background:#080c14">
                <img src="assets/stage_bg.webp" class="ch-bg" style="opacity:0.22;object-fit:cover;">
                <div class="ch-gradient" style="background:linear-gradient(135deg,rgba(8,12,20,0.55),rgba(251,191,36,0.08))"></div>
                <span class="ch-emoji">${ic('GraduationHat')}</span>
                <h2 class="ch-label" style="color:#fbbf24;text-shadow:0 0 12px rgba(251,191,36,0.5)">${label}</h2>
                <div class="stage-card-pills">
                    <span class="scp refused">15 ${ic('Cross')}</span>
                    <span class="scp pending">10 ○</span>
                    <span class="scp accepted">1 ${ic('Check')}</span>
                </div>
            </div>`;
        return div;
    }

    if (data.type === 'alternance') {
        const label = (currentLang === 'en' && data.cardLabelEn) ? data.cardLabelEn : data.cardLabel;
        div.innerHTML = `
            <div class="channel-inner" style="background:#0A2540">
                <img src="assets/alternance_bg.webp" class="ch-bg" style="opacity:0.55;object-fit:cover;">
                <div class="ch-gradient" style="background:linear-gradient(135deg,rgba(10,37,64,0.6),rgba(0,145,213,0.16))"></div>
                <span class="ch-emoji">${ic('Gears')}</span>
                <h2 class="ch-label" style="color:#0091D5;text-shadow:0 0 12px rgba(0,145,213,0.6)">${label}</h2>
            </div>`;
        return div;
    }

    const inner = document.createElement('div');
    inner.className = 'channel-inner';
    if (data.cardBgColor) inner.style.background = data.cardBgColor;

    if (data.bg) {
        const img = document.createElement('img');
        img.src = data.bg;
        img.alt = data.title;
        img.className = 'ch-bg';
        img.style.opacity = data.cardBgOpacity ?? 0.7;
        inner.appendChild(img);
    }

    if (data.cardGradient) {
        const grad = document.createElement('div');
        grad.className = 'ch-gradient';
        grad.style.background = data.cardGradient;
        inner.appendChild(grad);
    }

    if (data.icon) {
        const em = document.createElement('span');
        em.className = 'ch-emoji';
        em.innerHTML = ic(data.icon);
        inner.appendChild(em);
    }

    const label = document.createElement('h2');
    label.className = 'ch-label';
    const labelText = (currentLang === 'en' && data.cardLabelEn) ? data.cardLabelEn : (data.cardLabel || data.title);
    label.textContent = labelText;
    if (data.cardLabelColor) {
        label.style.color = data.cardLabelColor;
        label.style.textShadow = data.cardLabelShadow || '';
    }
    inner.appendChild(label);

    div.appendChild(inner);
    return div;
}

function renderGrid() {
    const track = document.getElementById('grid-track');
    track.innerHTML = '';

    const slots = getSlotsPerPage();
    activePAGES.forEach((pageChannels, pageIndex) => {
        const pageEl = document.createElement('div');
        pageEl.className = 'grid-page';
        pageEl.id = `grid-page-${pageIndex}`;

        pageChannels.forEach((ch, i) => pageEl.appendChild(createChannelEl(ch, i)));
        const empties = slots - pageChannels.length;
        for (let i = 0; i < empties; i++) {
            const div = document.createElement('div');
            div.className = 'channel empty';
            pageEl.appendChild(div);
        }
        track.appendChild(pageEl);
    });

    updatePageArrows();
    updateActivePageStyle();
    requestAnimationFrame(() => applyCarouselOffset(false));
}

function applyCarouselOffset(animated = true) {
    const track  = document.getElementById('grid-track');
    const pageEl = document.getElementById(`grid-page-${currentPage}`);
    if (!track || !pageEl) return;

    track.style.transition = animated
        ? 'transform 0.6s cubic-bezier(0.25, 1, 0.5, 1)'
        : 'none';

    const matrix   = new DOMMatrix(getComputedStyle(track).transform);
    const currentX = matrix.m41;

    const pageRect     = pageEl.getBoundingClientRect();
    const pageTrueLeft = pageRect.left - currentX;

    const vw      = window.innerWidth;
    const targetX = (vw - pageRect.width) / 2 - pageTrueLeft;

    track.style.transform = `translateX(${targetX}px)`;
}

function updateActivePageStyle() {
    activePAGES.forEach((_, i) => {
        const pageEl = document.getElementById(`grid-page-${i}`);
        if (pageEl) pageEl.classList.toggle('page-inactive', i !== currentPage);
    });
}

function updatePageArrows() {
    const leftArrow  = document.getElementById('page-arrow-left');
    const rightArrow = document.getElementById('page-arrow-right');
    if (leftArrow)  { leftArrow.style.opacity  = currentPage > 0 ? '1' : '0';                        leftArrow.style.pointerEvents  = currentPage > 0 ? 'all' : 'none'; }
    if (rightArrow) { rightArrow.style.opacity = currentPage < activePAGES.length - 1 ? '1' : '0';   rightArrow.style.pointerEvents = currentPage < activePAGES.length - 1 ? 'all' : 'none'; }
}

function navigatePage(dir) {
    const newPage = currentPage + dir;
    if (newPage < 0 || newPage >= activePAGES.length) return;
    sfxBack.currentTime = 0;
    sfxBack.play().catch(() => {});
    currentPage = newPage;
    applyCarouselOffset(true);
    updatePageArrows();
    updateActivePageStyle();
}

let lastIsMobile = (window.innerWidth <= 768 || isPhoneLayout());
window.addEventListener('resize', () => {
    document.body.classList.toggle('phone', isPhoneLayout());
    const isMobile = (window.innerWidth <= 768 || isPhoneLayout());
    if (isMobile !== lastIsMobile) {
        lastIsMobile   = isMobile;
        activePAGES    = computeActivePAGES();
        currentPage    = 0;
        renderGrid();
    } else {
        applyCarouselOffset(false);
    }
});

/* =========================================
   5. GESTION DE L'INTRODUCTION
   ========================================= */
function startExperience() {
    if (bgMusic) {
        bgMusic.volume = 0.5;
        bgMusic.play().catch(e => console.warn("Lecture auto bloquée :", e));
    }
    if (introScreen) {
        introScreen.style.opacity = '0';
        setTimeout(() => {
            introScreen.style.display = 'none';
            if (gridWrapper) gridWrapper.classList.add('grid-visible');
        }, 500);
    }
}

/* =========================================
   6. CONTENU DE L'OVERLAY
   ========================================= */
function renderOverlayContent(data) {
    if (data.type !== 'meteo' && window.MeteoScene) MeteoScene.stop();
    overlayContentBox.style.padding = '';
    overlayContentBox.style.overflow = '';
    overlayContentBox.style.justifyContent = 'center';
    overlayContentBox.style.alignItems = 'center';
    overlayContentBox.style.display = 'flex';
    overlayContentBox.style.flexDirection = 'column';
    overlayContentBox.style.color = '';
    overlay.style.background = '';

    const isEn = currentLang === 'en';

    if (startBtn) {
        startBtn.style.display = 'flex';
        startBtn.classList.remove('btn-disabled');
        startBtn.innerText = data.type === 'moi' ? t('overlay.cv') : t('overlay.start');
        startBtn.onclick = data.link
            ? () => {
                playStartSound();
                if (data.type === 'moi') {
                    window.open(data.link, '_blank');
                } else {
                    // Fondu au noir pour laisser le son se jouer
                    fadeAndNavigate(data.link);
                }
            }
            : null;
    }

    switch (data.type) {
        case 'moi':
            overlay.style.background = "linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)";
            overlayContentBox.innerHTML = `
                <div class="moi-layout">
                    <div class="moi-left">
                        <div class="moi-avatar-ring">
                            <img src="assets/alix-corbin.jpg" class="moi-avatar" alt="Alix Corbin">
                        </div>
                        <div class="moi-name">Alix Corbin</div>
                        <div class="moi-role">${isEn ? 'Developer in training' : 'Développeur en formation'}</div>
                        <div class="moi-location">${ic('MapPin')} Mayenne &amp; Sarthe</div>
                        <div class="moi-socials">
                            <a href="https://github.com/AlixCORBIN" target="_blank" rel="noopener" class="moi-social-btn" title="GitHub">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.385-1.335-1.755-1.335-1.755-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.295 24 12c0-6.63-5.37-12-12-12"/></svg>
                            </a>
                            <a href="https://www.linkedin.com/in/alix-corbin-6a89983a3/" target="_blank" rel="noopener" class="moi-social-btn" title="LinkedIn">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                            </a>
                        </div>
                    </div>
                    <div class="moi-right">
                        <div class="moi-card moi-card--highlight">
                            <div class="moi-card-icon">${ic('Card')}</div>
                            <div class="moi-card-body">
                                <div class="moi-card-title">${isEn ? 'Currently' : 'Actuellement'}</div>
                                <div class="moi-card-value">${isEn ? '<strong>Apprentice</strong> at <strong>Faure Herman</strong>' : '<strong>Alternant</strong> chez <strong>Faure Herman</strong>'}</div>
                            </div>
                        </div>
                        <div class="moi-card">
                            <div class="moi-card-icon">${ic('GraduationHat')}</div>
                            <div class="moi-card-body">
                                <div class="moi-card-title">${isEn ? 'Education' : 'Formation'}</div>
                                <div class="moi-card-value">${isEn ? '3rd year of <strong>CS Bachelor\'s Degree</strong>' : '3e année de <strong>BUT Informatique</strong>'}</div>
                            </div>
                        </div>
                        <div class="moi-card">
                            <div class="moi-card-icon">${ic('Code')}</div>
                            <div class="moi-card-body">
                                <div class="moi-card-title">${isEn ? 'Skills' : 'Compétences'}</div>
                                <div class="moi-skills">
                                    <span class="skill-pill">Java</span>
                                    <span class="skill-pill">Web</span>
                                    <span class="skill-pill">SQL</span>
                                    <span class="skill-pill">Arduino</span>
                                </div>
                            </div>
                        </div>
                        <div class="moi-card">
                            <div class="moi-card-icon">${ic('Sparkles')}</div>
                            <div class="moi-card-body">
                                <div class="moi-card-title">${isEn ? 'Soft skills' : 'Qualités'}</div>
                                <div class="moi-skills">
                                    <span class="skill-pill">${isEn ? 'Analytical' : 'Esprit analytique'}</span>
                                    <span class="skill-pill">${isEn ? 'Eloquent' : 'Éloquent'}</span>
                                    <span class="skill-pill">${isEn ? 'Leadership' : 'Leadership'}</span>
                                    <span class="skill-pill">${isEn ? 'Team player' : 'Sociable'}</span>
                                </div>
                            </div>
                        </div>
                        <div class="moi-cta">${isEn ? 'Press "View my CV" ' + ic('ArrowDown') : 'Appuyez sur "Voir mon CV" ' + ic('ArrowDown')}</div>
                    </div>
                </div>`;
            break;

        case 'blackjack':
            overlay.style.background = "black";
            overlayContentBox.style.padding = '0';
            overlayContentBox.style.overflow = 'hidden';
            overlayContentBox.innerHTML = `<img src="${data.bg}" style="width:100%;height:100%;object-fit:contain;">`;
            break;

        case 'tictactoe':
            overlay.style.background = "black";
            overlayContentBox.style.padding = '0';
            overlayContentBox.style.overflow = 'hidden';
            overlayContentBox.innerHTML = `
                <div class="overlay-image-bg">
                    <img class="overlay-bg-img" src="assets/tictactoe.webp" style="opacity:0.35;object-fit:cover;">
                    <div class="overlay-gradient" style="background:linear-gradient(135deg,rgba(10,10,30,0.7),rgba(0,80,120,0.4))"></div>
                    <div class="overlay-text-block">
                        <div class="ov-emoji">${ic('Grid')}</div>
                        <h1 class="ov-title" style="color:#4ac0e0;text-shadow:0 0 15px rgba(74,192,224,0.6)">${isEn ? 'TIC-TAC-TOE' : 'MORPION'}</h1>
                        <p class="ov-desc">${isEn ? 'A Java classic.<br>Play against a friend locally.' : 'Un classique en Java.<br>Jouez contre un ami en local.'}</p>
                    </div>
                </div>`;
            break;

        case 'image-bg':
        case 'ihm': {
            overlay.style.background = "black";
            overlayContentBox.style.padding = '0';
            overlayContentBox.style.overflow = 'hidden';
            const gradHtml = data.overlayGradient
                ? `<div class="overlay-gradient" style="background:${data.overlayGradient}"></div>`
                : '';
            const title = (isEn && data.overlayTitleEn) ? data.overlayTitleEn : data.overlayTitle;
            const desc  = (isEn && data.descEn) ? data.descEn : (data.desc || '');
            overlayContentBox.innerHTML = `
                <div class="overlay-image-bg">
                    <img class="overlay-bg-img" src="${data.bg}" style="opacity:${data.overlayBgOpacity ?? 0.5}">
                    ${gradHtml}
                    <div class="overlay-text-block">
                        <div class="ov-emoji">${ic(data.icon)}</div>
                        <h1 class="ov-title" style="font-size:${data.overlayTitleSize || '3rem'};letter-spacing:${data.overlayTitleLetterSpacing || '2px'};color:${data.overlayColor};${data.overlayTitleShadow ? `text-shadow:${data.overlayTitleShadow}` : ''}">${title}</h1>
                        <p class="ov-desc">${desc}</p>
                    </div>
                </div>`;
            break;
        }

        case 'construction': {
            overlay.style.background = "black";
            overlayContentBox.style.padding = '0';
            overlayContentBox.style.overflow = 'hidden';
            if (startBtn) {
                startBtn.classList.add('btn-disabled');
                startBtn.innerText = t('overlay.soon');
                startBtn.onclick = null;
            }
            const desc = (isEn && data.descEn) ? data.descEn : (data.desc || '');
            const title = (isEn && data.overlayTitleEn) ? data.overlayTitleEn : data.overlayTitle;
            overlayContentBox.innerHTML = `
                <div class="overlay-image-bg">
                    <img class="overlay-bg-img" src="${data.bg}" style="opacity:${data.overlayBgOpacity ?? 0.4}">
                    <div class="tape-cross tape-1" style="opacity:0.8;">${isEn ? 'IN DEVELOPMENT' : 'EN DÉVELOPPEMENT'}</div>
                    <div class="tape-cross tape-2" style="opacity:0.8;">${isEn ? 'ONGOING PROJECT' : 'PROJET EN COURS'}</div>
                    <div class="overlay-text-block">
                        <div class="ov-emoji">${ic(data.icon)}</div>
                        <h1 class="ov-title" style="color:${data.overlayColor}">${title}</h1>
                        <p class="ov-desc">${desc}</p>
                    </div>
                </div>`;
            break;
        }

        case 'awards': {
            overlay.style.background = "#06070f";
            overlayContentBox.style.padding = '0';
            overlayContentBox.style.overflow = 'hidden';
            if (startBtn) startBtn.style.display = 'none';
            overlayContentBox.innerHTML = `
                <div class="awards-page">

                    <div class="awards-hero-header">
                        <div class="awards-hero-trophy-wrap">${ic('Crown')}</div>
                        <h1 class="awards-hero-title">${isEn ? 'AWARDS' : 'RÉCOMPENSES'}</h1>
                        <p class="awards-hero-sub">${isEn ? 'Contests & Distinctions' : 'Concours & Distinctions'}</p>
                        <div class="awards-divider"></div>
                    </div>

                    <a href="https://www.univ-lemans.fr/fr/actualites/en-2026/ceremonie-des-walid.html"
                       target="_blank" rel="noopener" class="award-hero-card">
                        <img src="https://iut-laval.univ-lemans.fr/_resource/08-Actualit%C3%A9s/2026/F%C3%A9vrier/mmi%20sa%C3%A9/Meilleur%20Portfolio.png"
                             class="award-hero-bg" alt="">
                        <div class="award-hero-bg-fade"></div>
                        <div class="award-hero-bar"></div>
                        <div class="award-hero-content">
                            <div class="award-hero-year-ghost">2026</div>
                            <div class="award-hero-left">
                                <span class="award-rank-pill pill-gold">${ic('Crown')} ${isEn ? '1st Prize' : '1er Prix'}</span>
                                <h2 class="award-hero-name">${isEn ? 'Best Portfolio Award' : 'Prix du Meilleur Portfolio'}</h2>
                                <p class="award-hero-event">${isEn ? 'Walides Ceremony — Université du Mans' : 'Cérémonie des Walides — Université du Mans'}</p>
                                <span class="award-self-tag">${ic('Sparkles')} ${isEn ? 'This very portfolio!' : 'Ce portfolio lui-même\u00a0!'}</span>
                            </div>
                            <span class="award-hero-arrow">${ic('ArrowRight')}</span>
                        </div>
                    </a>

                    <div class="awards-bottom-row">

                        <a href="https://www.stjoseph-lasalle.fr/concours-deloquence-2023/"
                           target="_blank" rel="noopener" class="award-small-card">
                            <div class="award-small-bar bar-silver"></div>
                            <img src="assets/eloquence.jpg" class="award-small-img" alt="">
                            <div class="award-small-fade"></div>
                            <div class="award-small-content">
                                <div class="award-small-year">2023</div>
                                <span class="award-rank-pill pill-silver">${ic('Crown')} ${isEn ? '1st Place' : '1er Prix'}</span>
                                <div class="award-small-name">${isEn ? 'Public Speaking Contest' : "Concours d'Éloquence"}</div>
                                <div class="award-small-event">${isEn ? 'St Joseph La Salle High School' : 'Lycée St Joseph La Salle'}</div>
                            </div>
                        </a>

                        <div class="award-small-card award-no-link">
                            <div class="award-small-bar bar-bronze"></div>
                            <img src="assets/Castor.png" class="award-small-img" alt="">
                            <div class="award-small-fade"></div>
                            <div class="award-small-content">
                                <div class="award-small-year">2021</div>
                                <span class="award-rank-pill pill-bronze">${ic('Star')} Top 0,14%</span>
                                <div class="award-small-name">${isEn ? 'Castor Contest' : 'Concours Castor'}</div>
                                <div class="award-small-stat">${isEn ? '64th / 45,281 students' : '64ème / 45\u202f281 participants'}</div>
                                <div class="award-small-event">${isEn ? 'Informatics Competition' : 'Concours Informatique'}</div>
                            </div>
                        </div>

                    </div>
                </div>`;
            break;
        }

        case 'stats': {
            overlay.style.background = "linear-gradient(135deg, #080c14 0%, #0e1420 100%)";
            overlayContentBox.style.padding = '0';
            overlayContentBox.style.overflow = 'hidden';
            const statsDesc = isEn ? data.descEn : data.desc;
            overlayContentBox.innerHTML = `
                <div class="overlay-image-bg">
                    <img class="overlay-bg-img" src="assets/stats_bg.webp" style="opacity:0.2;object-fit:cover;">
                    <div class="overlay-gradient" style="background:linear-gradient(135deg,rgba(8,12,20,0.75),rgba(34,211,238,0.05))"></div>
                    <div class="overlay-text-block">
                        <div class="ov-emoji">${ic('Pie')}</div>
                        <h1 class="ov-title" style="font-size:3rem;letter-spacing:3px;color:#22d3ee;text-shadow:0 0 20px rgba(34,211,238,0.5)">${isEn ? 'STATISTICS' : 'STATISTIQUES'}</h1>
                        <p class="ov-desc">${statsDesc}</p>
                        <div class="stats-preview-bars">
                            <div class="spb" style="height:60%"></div>
                            <div class="spb" style="height:35%"></div>
                            <div class="spb" style="height:80%"></div>
                            <div class="spb" style="height:50%"></div>
                            <div class="spb" style="height:95%"></div>
                            <div class="spb" style="height:40%"></div>
                            <div class="spb" style="height:70%"></div>
                        </div>
                    </div>
                </div>`;
            break;
        }

        case 'stage': {
            overlay.style.background = "linear-gradient(135deg, #080c14 0%, #0e1420 100%)";
            overlayContentBox.style.padding = '0';
            overlayContentBox.style.overflow = 'hidden';
            const stageDesc = isEn ? data.descEn : data.desc;
            overlayContentBox.innerHTML = `
                <div class="overlay-image-bg">
                    <img class="overlay-bg-img" src="assets/stage_bg.webp" style="opacity:0.2;object-fit:cover;">
                    <div class="overlay-gradient" style="background:linear-gradient(135deg,rgba(8,12,20,0.75),rgba(251,191,36,0.05))"></div>
                    <div class="overlay-text-block">
                        <div class="ov-emoji">${ic('GraduationHat')}</div>
                        <h1 class="ov-title" style="font-size:3rem;letter-spacing:3px;color:#fbbf24;text-shadow:0 0 20px rgba(251,191,36,0.5)">${isEn ? 'INTERNSHIP' : 'STAGE'}</h1>
                        <p class="ov-desc">${stageDesc}</p>
                        <div style="display:flex;gap:10px;justify-content:center;margin-top:14px">
                            <span style="background:rgba(248,113,113,0.15);border:1px solid rgba(248,113,113,0.3);color:#f87171;padding:4px 12px;border-radius:12px;font-size:0.75rem">15 ${isEn ? 'rejected' : 'refus'}</span>
                            <span style="background:rgba(251,146,60,0.15);border:1px solid rgba(251,146,60,0.3);color:#fb923c;padding:4px 12px;border-radius:12px;font-size:0.75rem">10 ${isEn ? 'pending' : 'en attente'}</span>
                            <span style="background:rgba(74,222,128,0.15);border:1px solid rgba(74,222,128,0.3);color:#4ade80;padding:4px 12px;border-radius:12px;font-size:0.75rem">${ic('Check')} Faure Herman</span>
                        </div>
                    </div>
                </div>`;
            break;
        }

        case 'alternance': {
            overlay.style.background = "linear-gradient(135deg, #0A2540 0%, #07192C 100%)";
            overlayContentBox.style.padding = '0';
            overlayContentBox.style.overflow = 'hidden';
            const altDesc = isEn ? data.descEn : data.desc;
            overlayContentBox.innerHTML = `
                <div class="overlay-image-bg">
                    <img class="overlay-bg-img" src="assets/alternance_bg.webp" style="opacity:0.3;object-fit:cover;">
                    <div class="overlay-gradient" style="background:linear-gradient(135deg,rgba(10,37,64,0.75),rgba(0,145,213,0.08))"></div>
                    <div class="overlay-text-block">
                        <div class="ov-emoji">${ic('Gears')}</div>
                        <h1 class="ov-title" style="font-size:2.1rem;letter-spacing:1px;color:#0091D5;text-shadow:0 0 20px rgba(0,145,213,0.5)">${isEn ? data.overlayTitleEn : data.overlayTitle}</h1>
                        <p class="ov-desc">${altDesc}</p>
                        <div style="display:flex;gap:10px;justify-content:center;margin-top:14px;flex-wrap:wrap">
                            <span style="background:rgba(0,145,213,0.15);border:1px solid rgba(0,145,213,0.35);color:#0091D5;padding:4px 12px;border-radius:12px;font-size:0.75rem">${ic('Gears')} Embarqué</span>
                            <span style="background:rgba(0,145,213,0.15);border:1px solid rgba(0,145,213,0.35);color:#0091D5;padding:4px 12px;border-radius:12px;font-size:0.75rem">${ic('Code')} Backend</span>
                            <span style="background:rgba(0,145,213,0.15);border:1px solid rgba(0,145,213,0.35);color:#0091D5;padding:4px 12px;border-radius:12px;font-size:0.75rem">${ic('Palette')} Frontend</span>
                        </div>
                    </div>
                </div>`;
            break;
        }

                case 'profil': {
            overlay.style.background = "linear-gradient(135deg, #0d0f1a 0%, #16192e 100%)";
            overlayContentBox.style.padding = '0';
            overlayContentBox.style.overflow = 'hidden';
            const profilDesc = isEn ? data.descEn : data.desc;
            overlayContentBox.innerHTML = `
                <div class="overlay-image-bg">
                    <div class="overlay-gradient" style="background:linear-gradient(135deg,rgba(13,15,26,0.6),rgba(108,92,231,0.12))"></div>
                    <div class="overlay-text-block">
                        <div class="ov-emoji">${ic('Card')}</div>
                        <h1 class="ov-title" style="font-size:2.2rem;letter-spacing:2px;color:#a78bfa;text-shadow:0 0 20px rgba(108,92,231,0.6)">${isEn ? 'MY PRO PROFILE' : 'MON PROFIL PRO'}</h1>
                        <p class="ov-desc">${profilDesc}</p>
                        <div style="display:flex;gap:10px;justify-content:center;margin-top:14px;flex-wrap:wrap">
                            <span style="background:rgba(108,92,231,0.15);border:1px solid rgba(108,92,231,0.35);color:#a78bfa;padding:4px 12px;border-radius:12px;font-size:0.75rem">${ic('Code')} Full-Stack</span>
                            <span style="background:rgba(74,192,224,0.12);border:1px solid rgba(74,192,224,0.3);color:#4ac0e0;padding:4px 12px;border-radius:12px;font-size:0.75rem">Java</span>
                            <span style="background:rgba(74,192,224,0.12);border:1px solid rgba(74,192,224,0.3);color:#4ac0e0;padding:4px 12px;border-radius:12px;font-size:0.75rem">${ic('Globe')} Web</span>
                            <span style="background:rgba(74,222,128,0.1);border:1px solid rgba(74,222,128,0.3);color:#4ade80;padding:4px 12px;border-radius:12px;font-size:0.75rem">${ic('Gears')} IoT</span>
                        </div>
                    </div>
                </div>`;
            break;
        }

        case 'ecrip': {
            overlay.style.background = "linear-gradient(135deg, #0a1a0f 0%, #0d2010 100%)";
            overlayContentBox.style.padding = '0';
            overlayContentBox.style.overflow = 'hidden';
            if (startBtn) {
                startBtn.classList.add('btn-disabled');
                startBtn.innerText = isEn ? 'Launch' : 'Lancer';
                startBtn.onclick = null;
            }
            const ecripDesc = isEn ? data.descEn : data.desc;
            overlayContentBox.innerHTML = `
                <div class="overlay-image-bg">
                    <div class="overlay-gradient" style="background:linear-gradient(135deg,rgba(10,26,15,0.5),rgba(34,197,94,0.08))"></div>
                    <div class="overlay-text-block">
                        <div class="ov-emoji">${ic('Pen')}</div>
                        <h1 class="ov-title" style="font-size:3rem;letter-spacing:4px;color:#4ade80;text-shadow:0 0 20px rgba(34,197,94,0.6)">ÉCRI+</h1>
                        <p class="ov-desc">${ecripDesc}</p>
                        <div style="margin-top:22px;display:flex;flex-direction:column;align-items:center;gap:6px">
                            <div style="font-size:0.62rem;letter-spacing:3px;text-transform:uppercase;color:rgba(74,222,128,0.6)">${isEn ? 'current score' : 'score actuel'}</div>
                            <div style="font-size:3rem;font-weight:900;color:#4ade80;text-shadow:0 0 24px rgba(34,197,94,0.6);line-height:1">670</div>
                            <div style="font-size:1rem;color:rgba(74,222,128,0.7);letter-spacing:2px">${isEn ? 'points' : 'points'}</div>
                        </div>
                    </div>
                </div>`;
            break;
        }

        case 'meteo': {
            overlay.style.background = '#2a3a4c';
            overlayContentBox.style.alignItems = 'stretch';
            if (startBtn) startBtn.style.display = 'none';
            renderWeatherOverlay();
            if (!weatherCache) loadWeather();
            break;
        }

        default:
            overlay.style.background = "white";
            overlayContentBox.innerHTML = `
                <div class="start-icon">${data.icon ? ic(data.icon) : ''}</div>
                <div class="start-title">${isEn ? (data.titleEn || data.title) : data.title}</div>
                <div class="start-subtitle">${isEn ? 'Start this channel?' : 'Démarrer cette chaîne\u00a0?'}</div>`;
    }
}

/* =========================================
   7. ANIMATION & NAVIGATION
   ========================================= */
function zoomChannel(element) {
    if (element.classList.contains('empty')) return;
    playChannelSequence();
    activeCard = element;
    renderOverlayContent(element._channelData);
    // Tracking clics chaînes
    const chName = element._channelData.title || 'unknown';
    sbPost('increment_channel_click', { p_channel: chName });

    const rect = element.getBoundingClientRect();
    overlay.style.display = 'flex';
    overlay.style.transition = 'none';
    overlay.style.top = rect.top + 'px';
    overlay.style.left = rect.left + 'px';
    overlay.style.width = rect.width + 'px';
    overlay.style.height = rect.height + 'px';
    overlay.style.borderRadius = '20px';

    if (mainFooter) mainFooter.classList.add('footer-hidden');
    overlay.offsetHeight;

    overlay.style.transition = 'all 0.6s cubic-bezier(0.25, 1, 0.5, 1)';
    overlay.style.top = '0px';
    overlay.style.left = '0px';
    overlay.style.width = '100%';
    overlay.style.height = '100%';
    overlay.style.borderRadius = '0px';

    element.classList.add('hidden');
    setTimeout(() => { overlay.classList.add('active'); }, 50);
}

function closeZoom() {
    if (!activeCard) return;
    sfxBack.currentTime = 0;
    sfxBack.play().catch(e => console.warn("Audio Back bloqué:", e));
    stopChannelSequence();

    overlay.classList.remove('active');
    const rect = activeCard.getBoundingClientRect();
    overlay.style.top = rect.top + 'px';
    overlay.style.left = rect.left + 'px';
    overlay.style.width = rect.width + 'px';
    overlay.style.height = rect.height + 'px';
    overlay.style.borderRadius = '20px';

    if (mainFooter) mainFooter.classList.remove('footer-hidden');
    setTimeout(() => {
        overlay.style.display = 'none';
        if (window.MeteoScene) MeteoScene.stop();
        meteoView = null;
        activeCard.classList.remove('hidden');
        activeCard = null;
    }, 600);
}

function navigate(direction) {
    const channelEls = Array.from(document.querySelectorAll('.channel:not(.empty)'));
    if (channelEls.length < 2) return;
    stopChannelSequence();
    playChannelSequence();
    const currentIndex = channelEls.indexOf(activeCard);
    const newIndex = (currentIndex + direction + channelEls.length) % channelEls.length;
    const nextCard = channelEls[newIndex];
    activeCard.classList.remove('hidden');
    nextCard.classList.add('hidden');
    activeCard = nextCard;
    renderOverlayContent(nextCard._channelData);
}

/* =========================================
   8. MUSIQUE
   ========================================= */
let musicMuted = false;

function toggleMusic() {
    musicMuted = !musicMuted;
    const btn = document.getElementById('music-btn');
    const iconOn = document.getElementById('music-icon');
    const iconOff = document.getElementById('music-icon-muted');

    if (musicMuted) {
        bgMusic.pause();
        iconOn.style.display = 'none';
        iconOff.style.display = 'block';
        btn.classList.add('music-muted');
    } else {
        bgMusic.play().catch(() => {});
        iconOn.style.display = 'block';
        iconOff.style.display = 'none';
        btn.classList.remove('music-muted');
    }
    sbPost('increment_preference', { p_event: musicMuted ? 'music_muted' : 'music_unmuted' });
}

/* =========================================
   9. DARK MODE
   ========================================= */
function toggleDarkMode() {
    const isDark = document.body.classList.toggle('dark-mode');
    localStorage.setItem('darkMode', isDark ? '1' : '0');
    sfxBack.currentTime = 0;
    sfxBack.play().catch(() => {});
    sbPost('increment_preference', { p_event: isDark ? 'dark_mode_on' : 'dark_mode_off' });
}

if (localStorage.getItem('darkMode') === '1') {
    document.body.classList.add('dark-mode');
}

/* =========================================
   10. MODAL CONTACT
   ========================================= */
function openContact() {
    const modal = document.getElementById('contact-modal');
    if (modal) {
        modal.classList.add('contact-visible');
        sfxStart.currentTime = 0;
        sfxStart.play().catch(() => {});
    }
}

function closeContact() {
    const modal = document.getElementById('contact-modal');
    if (modal) modal.classList.remove('contact-visible');
}

/* =========================================
   11. HORLOGE
   ========================================= */
// Afficheur 7 segments (horloge du menu Wii)
const SEG_ON = ['abcdef','bc','abged','abgcd','fgbc','afgcd','afgedc','abc','abcdefg','abcdfg'];
const SEG_PATH = {
    a: 'M7 3h22l-4 5H11z',   b: 'M31 5l-4 5v17l4 4z',   c: 'M31 37l-4 4v17l4 5z',
    d: 'M7 65h22l-4-5H11z',  e: 'M5 37l4 4v17l-4 5z',    f: 'M5 5l4 5v17l-4 4z',
    g: 'M8 34l4-3h12l4 3-4 3H12z',
};
function segDigits(str) {
    return [...str].map(ch => {
        const on = SEG_ON[+ch] || '';
        const paths = Object.keys(SEG_PATH).map(k => `<path d="${SEG_PATH[k]}"${on.includes(k) ? '' : ' class="off"'}/>`).join('');
        return `<svg class="seg" viewBox="0 0 36 68" aria-hidden="true">${paths}</svg>`;
    }).join('');
}

function updateClock() {
    const now = new Date();
    const hEl = document.getElementById('h');
    const mEl = document.getElementById('m');
    const ampmEl = document.getElementById('ampm');
    const dateEl = document.getElementById('date');

    // Chiffres à segments façon Wii (SVG), mis à jour seulement quand ils changent
    const hh = String(now.getHours()), mm = String(now.getMinutes()).padStart(2, '0');
    if (hEl && hEl.dataset.v !== hh) { hEl.dataset.v = hh; hEl.innerHTML = segDigits(hh); }
    if (mEl && mEl.dataset.v !== mm) { mEl.dataset.v = mm; mEl.innerHTML = segDigits(mm); }
    if (ampmEl) ampmEl.innerText = '';
    if (dateEl) {
        const daysFr = ['Dim', 'Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam'];
        const daysEn = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
        const days = currentLang === 'en' ? daysEn : daysFr;
        dateEl.innerText = `${days[now.getDay()]} ${String(now.getDate()).padStart(2, '0')}/${String(now.getMonth() + 1).padStart(2, '0')}`;
    }
}

setInterval(updateClock, 1000);
updateClock();

/* =========================================
   SUPABASE — HELPERS + COMPTEURS
   ========================================= */
// Compteur total de visites (affiché dans le footer)
sbPost('increment_views')
    .then(r => r && r.json())
    .then(count => {
        const el = document.getElementById('visitor-count');
        if (el && count) el.innerHTML = ic('User') + ' ' + Number(count).toLocaleString('fr-FR') + ' visites';
    })
    .catch(() => {});

// Compteur journalier (pour la page stats)
sbPost('increment_daily_visit').catch(() => {});

/* =========================================
   12. MÉTÉO
   Scène animée : meteo-scene.js (window.MeteoScene). Ici : données, panneau, choix d'ambiance.
   ========================================= */
const WEATHER_API_KEY = 'd9409f721206c46f1b0cda57aa74d801';

const METEO_KINDS = ['clear', 'clouds', 'rain', 'storm', 'snow', 'fog', 'wind'];
const METEO_TXT = {
    fr: { clear: 'Dégagé', clouds: 'Nuages', rain: 'Pluie', drizzle: 'Bruine', storm: 'Orage', snow: 'Neige', fog: 'Brouillard', wind: 'Vent' },
    en: { clear: 'Clear', clouds: 'Clouds', rain: 'Rain', drizzle: 'Drizzle', storm: 'Storm', snow: 'Snow', fog: 'Fog', wind: 'Wind' }
};
const METEO_HINTS = {
    fr: {
        clearDay: 'Clique dans le ciel : les oiseaux s’envolent.',
        clearNight: 'Clique dans le ciel pour une étoile filante.',
        clouds: 'Bouge la souris : les nuages suivent en profondeur.',
        rain: 'Bouge la souris : la pluie glisse autour du curseur.',
        storm: 'Clique dans le ciel pour déclencher un éclair.',
        snow: 'Bouge la souris pour écarter les flocons. La neige s’accumule au sol.',
        fog: 'Passe la souris pour dissiper le brouillard.',
        wind: 'Bouge la souris : les feuilles l’évitent. Clique pour une rafale.'
    },
    en: {
        clearDay: 'Click the sky: the birds fly off.',
        clearNight: 'Click the sky for a shooting star.',
        clouds: 'Move the mouse: the clouds follow in depth.',
        rain: 'Move the mouse: the rain slides around the cursor.',
        storm: 'Click the sky to trigger a lightning strike.',
        snow: 'Move the mouse to push the flakes away. Snow builds up on the ground.',
        fog: 'Hover to clear the fog.',
        wind: 'Move the mouse: the leaves dodge it. Click for a gust.'
    }
};

let weatherCache   = null;
let forecastCache  = null;
let weatherLoading = false;
let weatherError   = false;
let meteoView      = null;   // null = météo réelle, sinon { kind, night } choisi dans « Autres ambiances »

const meteoLang = () => (currentLang === 'en' ? 'en' : 'fr');

function meteoRealCfg() {
    return weatherCache ? MeteoScene.fromWeather(weatherCache) : null;
}

function meteoCfg() {
    if (meteoView) return MeteoScene.preset(meteoView.kind, meteoView.night);
    const h = new Date().getHours();
    return meteoRealCfg() || MeteoScene.preset('clouds', h < 7 || h >= 20);
}

function meteoHint(cfg) {
    const lang = meteoLang();
    const key = cfg.kind === 'clear' ? (cfg.night ? 'clearNight' : 'clearDay')
              : cfg.kind === 'drizzle' ? 'rain' : cfg.kind;
    let txt = METEO_HINTS[lang][key];
    const touch = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
    if (touch) {
        txt = lang === 'en'
            ? txt.replace('Move the mouse', 'Drag your finger').replace('Hover', 'Drag your finger').replace('Click the sky', 'Tap the sky').replace('Click', 'Tap').replace('cursor', 'finger')
            : txt.replace('Bouge la souris', 'Glisse le doigt').replace('Passe la souris', 'Glisse le doigt').replace('Clique dans le ciel', 'Touche le ciel').replace('Clique', 'Touche').replace('du curseur', 'du doigt');
    }
    return txt;
}

function meteoIconFor(kind, night) {
    if (kind === 'clear') return night ? 'Moon' : 'Sun';
    if (kind === 'storm') return 'AlertTriangle';
    return '';
}

function buildForecastHTML(forecastData) {
    if (!forecastData || !forecastData.list) return '';
    const lang = meteoLang();
    const dayNames = lang === 'en' ? ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] : ['Dim', 'Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam'];
    const d0 = new Date();
    const todayStr = `${d0.getFullYear()}-${String(d0.getMonth() + 1).padStart(2, '0')}-${String(d0.getDate()).padStart(2, '0')}`;
    const byDay = {};
    forecastData.list.forEach(entry => {
        const day = entry.dt_txt.slice(0, 10);
        if (day === todayStr) return;
        (byDay[day] = byDay[day] || []).push(entry);
    });
    const days = Object.keys(byDay).slice(0, 5);
    if (!days.length) return '';

    const items = days.map(day => {
        const entries = byDay[day];
        const midday  = entries.find(e => e.dt_txt.includes('12:00:00')) || entries[Math.floor(entries.length / 2)];
        const kind    = MeteoScene.kindFromId(midday.weather[0].id);
        const tMin    = Math.round(Math.min(...entries.map(e => e.main.temp_min)));
        const tMax    = Math.round(Math.max(...entries.map(e => e.main.temp_max)));
        const dow     = dayNames[new Date(day + 'T12:00:00').getDay()];
        return `
            <li class="meteo-day">
                <span class="meteo-label">${dow}</span>
                <span class="meteo-day-kind">${METEO_TXT[lang][kind]}</span>
                <span class="meteo-day-temps"><b>${tMax}°</b> ${tMin}°</span>
            </li>`;
    }).join('');
    return `<ul class="meteo-forecast">${items}</ul>`;
}

function meteoBodyHTML() {
    const en = meteoLang() === 'en';
    if (!weatherCache) {
        const msg = weatherError
            ? (en ? 'Location unavailable or denied. You can still browse the conditions below.' : 'Localisation refusée ou indisponible. Tu peux quand même parcourir les ambiances ci-dessous.')
            : (en ? 'Locating…' : 'Localisation…');
        return `<p class="meteo-status">${msg}</p>`;
    }
    const d        = weatherCache;
    const nbsp     = ' ';
    const temp     = Math.round(d.main.temp);
    const feels    = Math.round(d.main.feels_like);
    const tMin     = Math.round(d.main.temp_min);
    const tMax     = Math.round(d.main.temp_max);
    const humidity = d.main.humidity;
    const wind     = Math.round(d.wind.speed * 3.6);
    const desc     = d.weather[0].description.charAt(0).toUpperCase() + d.weather[0].description.slice(1);
    const place    = [d.name, d.sys && d.sys.country].filter(Boolean).join(', ');
    return `
        <div class="meteo-place">${ic('MapPin')}<span>${place}</span><span class="meteo-badge">${en ? 'Preview' : 'Aperçu'}</span></div>
        <div class="meteo-now">
            <div class="meteo-temp">${temp}°</div>
            <div class="meteo-now-text">
                <div class="meteo-cond">${desc}</div>
                <div class="meteo-feels">${en ? 'Feels like' : 'Ressenti'} ${feels}°</div>
            </div>
        </div>
        <dl class="meteo-stats">
            <div><dt class="meteo-label">Min / Max</dt><dd>${tMin}° / ${tMax}°</dd></div>
            <div><dt class="meteo-label">${en ? 'Humidity' : 'Humidité'}</dt><dd>${humidity}${en ? '' : nbsp}%</dd></div>
            <div><dt class="meteo-label">${en ? 'Wind' : 'Vent'}</dt><dd>${wind}${nbsp}km/h</dd></div>
        </dl>
        ${buildForecastHTML(forecastCache)}`;
}

function meteoChipsHTML() {
    const lang = meteoLang(), en = lang === 'en';
    const cfg = meteoCfg();
    const chip = (attr, label, on) => `<button type="button" class="meteo-chip" ${attr} aria-pressed="${on}">${label}</button>`;
    const live = weatherCache ? chip('data-live', en ? 'Live' : 'Actuelle', !meteoView) : '';
    const kinds = METEO_KINDS.map(k => chip(`data-kind="${k}"`, METEO_TXT[lang][k], !!meteoView && meteoView.kind === k)).join('');
    return `${live}${kinds}${chip('data-night', ic('Moon') + (en ? ' Night' : ' Nuit'), cfg.night)}`;
}

function updateMeteoCard() {
    const sub = document.getElementById('meteo-card-sub');
    const icon = document.getElementById('meteo-card-icon');
    if (!weatherCache) return;
    const real = meteoRealCfg();
    const name = METEO_TXT[meteoLang()][real.kind];
    if (sub) sub.textContent = `${Math.round(weatherCache.main.temp)}° · ${name}`;
    if (icon) {
        const n = meteoIconFor(real.kind, real.night);
        icon.innerHTML = n ? ic(n) : '';
    }
}

function renderWeatherOverlay() {
    const en = meteoLang() === 'en';
    const cfg = meteoCfg();
    overlayContentBox.innerHTML = `
        <div class="meteo-wrap">
            <section class="meteo-panel${MeteoScene.isLight(cfg) ? '' : ' is-dark'}${meteoView ? ' is-preview' : ''}" aria-label="${en ? 'Weather' : 'Météo'}">
                <div class="meteo-body" aria-live="polite">${meteoBodyHTML()}</div>
                <div class="meteo-ambiance">
                    <div class="meteo-label">${en ? 'Other conditions' : 'Autres ambiances'}</div>
                    <div class="meteo-chips" role="group" aria-label="${en ? 'Other conditions' : 'Autres ambiances'}">${meteoChipsHTML()}</div>
                    <p class="meteo-hint">${meteoHint(cfg)}</p>
                </div>
            </section>
        </div>`;
    overlayContentBox.querySelector('.meteo-chips').addEventListener('click', onMeteoChip);
    MeteoScene.start(overlay, cfg);
    updateMeteoCard();
}

// Changer d'ambiance sans reconstruire le panneau : la scène fait un fondu
function syncMeteoUI() {
    const cfg = meteoCfg();
    MeteoScene.set(cfg);
    const panel = overlayContentBox.querySelector('.meteo-panel');
    if (!panel) return;
    panel.classList.toggle('is-dark', !MeteoScene.isLight(cfg));
    panel.classList.toggle('is-preview', !!meteoView);
    panel.querySelector('.meteo-chips').innerHTML = meteoChipsHTML();
    panel.querySelector('.meteo-hint').textContent = meteoHint(cfg);
}

function onMeteoChip(e) {
    const btn = e.target.closest('.meteo-chip');
    if (!btn) return;
    const cur = meteoCfg();
    if (btn.hasAttribute('data-live')) {
        meteoView = null;
    } else if (btn.hasAttribute('data-night')) {
        meteoView = { kind: cur.kind, night: !cur.night };
        const real = meteoRealCfg();
        if (real && real.kind === meteoView.kind && real.night === meteoView.night) meteoView = null;
    } else {
        meteoView = { kind: btn.dataset.kind, night: cur.night };
    }
    sfxClick1.currentTime = 0;
    sfxClick1.play().catch(() => {});
    syncMeteoUI();
    const again = overlayContentBox.querySelector(btn.hasAttribute('data-kind') ? `[data-kind="${btn.dataset.kind}"]` : btn.hasAttribute('data-night') ? '[data-night]' : '[data-live]');
    if (again) again.focus();
}


// La géolocalisation n'est demandée qu'à l'ouverture de la chaîne Météo (pas au chargement)
function isMeteoOpen() {
    return !!(activeCard && activeCard._channelData && activeCard._channelData.type === 'meteo');
}

function loadWeather() {
    if (weatherLoading || weatherCache) return;
    if (!navigator.geolocation) { weatherError = true; if (isMeteoOpen()) renderWeatherOverlay(); return; }
    weatherLoading = true;
    weatherError = false;
    navigator.geolocation.getCurrentPosition(pos => {
        const { latitude: lat, longitude: lon } = pos.coords;
        const base = 'https://api.openweathermap.org/data/2.5';
        const q = `lat=${lat}&lon=${lon}&appid=${WEATHER_API_KEY}&units=metric&lang=${currentLang}`;
        Promise.all([
            fetch(`${base}/weather?${q}`).then(r => r.json()),
            fetch(`${base}/forecast?${q}`).then(r => r.json()).catch(() => null)
        ]).then(([w, f]) => {
            if (!w || !w.main) throw new Error('weather');
            weatherCache = w;
            if (f && f.list) forecastCache = f;
        }).catch(() => { weatherError = true; })
          .finally(() => {
              weatherLoading = false;
              if (isMeteoOpen()) renderWeatherOverlay();
          });
    }, () => {
        weatherLoading = false;
        weatherError = true;
        if (isMeteoOpen()) renderWeatherOverlay();
    }, { timeout: 12000, maximumAge: 600000 });
}

/* =========================================
   13. RACCOURCIS CLAVIER
   ========================================= */
document.addEventListener('keydown', e => {
    // Éléments cliquables non natifs (role="button") : Entrée / Espace = clic
    if ((e.key === 'Enter' || e.key === ' ') && e.target && e.target.getAttribute && e.target.getAttribute('role') === 'button') {
        e.preventDefault();
        e.target.click();
        return;
    }
    const inOverlay = !!activeCard;
    const key = e.key;

    if (inOverlay) {
        if (key === 'ArrowLeft'  || key === 'q' || key === 'Q') { e.preventDefault(); navigate(-1); }
        if (key === 'ArrowRight' || key === 'd' || key === 'D') { e.preventDefault(); navigate(1); }
        if (key === 'Escape')                                    { e.preventDefault(); closeZoom(); }
    } else {
        if (key === 'ArrowLeft'  || key === 'q' || key === 'Q') { e.preventDefault(); navigatePage(-1); }
        if (key === 'ArrowRight' || key === 'd' || key === 'D') { e.preventDefault(); navigatePage(1); }
    }
});

/* =========================================
   FONDU AU NOIR — Transition de page
   ========================================= */
const _pageFade = document.createElement('div');
_pageFade.style.cssText = [
    'position:fixed', 'inset:0', 'background:#000',
    'opacity:1', 'pointer-events:none',
    'transition:opacity 0.5s ease',
    'z-index:99999'
].join(';');
document.body.appendChild(_pageFade);

// Fade-in dès que la page est prête
requestAnimationFrame(() => {
    requestAnimationFrame(() => { _pageFade.style.opacity = '0'; });
});

function fadeAndNavigate(url) {
    _pageFade.style.pointerEvents = 'all';
    _pageFade.style.opacity = '1';
    setTimeout(() => { window.location.href = url; }, 580);
}

/* =========================================
   14. INITIALISATION
   ========================================= */
renderGrid();
applyTranslations(currentLang);

