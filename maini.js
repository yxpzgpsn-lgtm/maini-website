/* ============================================
   JAVASCRIPT - VERSION AVEC IMAGES
   ============================================ */

// ============================================
// CONFIGURATION DES IMAGES
// CHANGEZ LES NOMS DES FICHIERS ICI
// ============================================
const IMAGES = {
    // Image de la flèche
    arrow: 'arrow.png',
    
    // Image de la fleur sur la tête
    flower: 'flower.jpg',
    
    // Image du coeur en haut
    headerHeart: 'heart.png',
    
    // Image des coeurs décoratifs
    decorativeHeart: 'heart.png',
    
    // Image des étoiles fixes
    star: 'star.png',
    
    // Image des étoiles scintillantes (après succès)
    twinkleStar: '001.png'

};

// ============================================
// RÉCUPÉRATION DES ÉLÉMENTS HTML
// ============================================
let container, mainCard, successScreen, btnYes, btnNo, questionText, mouth, head, twinkleStars;

function initializeElements() {
    container = document.getElementById('container');
    mainCard = document.getElementById('mainCard');
    successScreen = document.getElementById('successScreen');
    btnYes = document.getElementById('btnYes');
    btnNo = document.getElementById('btnNo');
    questionText = document.getElementById('questionText');
    mouth = document.getElementById('mouth');
    head = document.getElementById('head');
    twinkleStars = document.getElementById('twinkleStars');
    
    // Attacher les événements
    if (btnYes && btnNo) {
        btnYes.addEventListener('click', handleYesClick);
        btnNo.addEventListener('click', handleNoClick);
        btnNo.addEventListener('touchstart', handleNoTouchStart);
    }
}

// ============================================
// VARIABLES
// ============================================
let noClickCount = 0;

// ============================================
// FONCTIONS
// ============================================

/**
 * Créer des étoiles scintillantes (appelé après succès)
 * Ces étoiles utilisent l'image définie dans IMAGES.twinkleStar
 */
function createTwinkleStars() {
    for (let i = 0; i < 30; i++) {
        const star = document.createElement('img');
        star.className = 'twinkle-star';
        star.src = IMAGES.twinkleStar; // CHANGEZ LE NOM DE L'IMAGE EN HAUT
        star.alt = 'star';
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        star.style.animationDelay = Math.random() * 2 + 's';
        twinkleStars.appendChild(star);
    }
}

/**
 * Créer des personnages volants (appelé après succès)
 * Génère plusieurs petits personnages pour l'écran de succès
 */
function createFlyingCharacters() {
    const container = document.getElementById('flyingCharacters');
    
    for (let i = 0; i < 8; i++) {
        const character = document.createElement('div');
        character.className = 'flying-character';
        character.style.left = Math.random() * 80 + 10 + '%';
        character.style.top = Math.random() * 60 + '%';
        character.style.animationDelay = Math.random() * 2 + 's';
        
        // Créer le personnage stick figure - TAILLES AGRANDIES
        const html = `
            <div style="width: 100px; height: 100px; border: 5px solid white; border-radius: 50%; margin: 0 auto; position: relative;">
                <div style="position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%);">
                    <div style="display: flex; gap: 24px; margin-bottom: 10px; justify-content: center;">
                        <div style="width: 12px; height: 12px; background: white; border-radius: 50%;"></div>
                        <div style="width: 12px; height: 12px; background: white; border-radius: 50%;"></div>
                    </div>
                    <div style="width: 40px; height: 20px; border: 4px solid white; border-top: none; border-radius: 0 0 40px 40px; margin: 0 auto;"></div>
                </div>
            </div>
            <div style="width: 5px; height: 60px; background: white; margin: 5px auto; position: relative;">
                <div style="position: absolute; top: 10px; left: 50%; transform: translateX(-50%); width: 80px; height: 5px; background: white;"></div>
            </div>
            <div style="display: flex; justify-content: center; gap: 25px;">
                <div style="width: 5px; height: 40px; background: white; transform: rotate(20deg);"></div>
                <div style="width: 5px; height: 40px; background: white; transform: rotate(-20deg);"></div>
            </div>
        `;
        
        character.innerHTML = html;
        container.appendChild(character);
    }
}

// ============================================
// FONCTIONS D'ÉVÉNEMENTS
// ============================================

/**
 * ÉVÉNEMENT: Clic sur le bouton NO
 * Le bouton se déplace et le personnage devient triste
 */
function handleNoClick(e) {
    e.preventDefault();
    noClickCount++;

    // Changer l'expression et le message selon le nombre de clics
    if (noClickCount === 1) {
        mouth.classList.add('sad');
        questionText.innerHTML = 'Really?<br>Are you sure?';
    } 
    else if (noClickCount === 2) {
        questionText.innerHTML = 'Please...<br>pretty please?';
    } 
    else {
        questionText.innerHTML = "I'll be really sad...";
    }

    // Déplacer le bouton NO à une position aléatoire
    const maxX = window.innerWidth - btnNo.offsetWidth - 100;
    const maxY = window.innerHeight - btnNo.offsetHeight - 100;
    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;

    btnNo.style.position = 'fixed';
    btnNo.style.left = randomX + 'px';
    btnNo.style.top = randomY + 'px';
}

/**
 * ÉVÉNEMENT: Clic sur le bouton YES
 * Affiche l'écran de succès avec animations
 */
function handleYesClick() {
    // Changer le fond en rose/rouge
    container.classList.add('success');
    
    // Masquer la carte et afficher le succès
    mainCard.style.display = 'none';
    successScreen.classList.add('active');
    
    // Créer des étoiles scintillantes
    createTwinkleStars();
    
    // Créer des personnages volants
    createFlyingCharacters();

    // Afficher un message après 1.5 secondes
    setTimeout(() => {
        alert('🎉 Yay! Best Valentine ever! 💕');
    }, 1500);
}

/**
 * ÉVÉNEMENT: Support tactile pour mobile (bouton NO)
 */
function handleNoTouchStart(e) {
    e.preventDefault();
    handleNoClick(e);
}

// ============================================
// INITIALISER QUAND LE DOM EST PRÊT
// ============================================
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeElements);
} else {
    initializeElements();
}
