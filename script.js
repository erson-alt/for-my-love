const container = document.getElementById('hearts-container');
const phrases = ['❤️ Te Amo ❤️', '💕 mi princesita 💕', '💖 Te Amo 💖', '❤️ Forever 💕', '💕 i love you 💕', '💖 Te Amo 💖', '💗 Siempre 💗', 
'❤️ Eres Mi Todo ❤️', '💕 Te Amo Más Que A Nada mi amor 💕', '💖 Mi Corazón Es Tuyo 💖', '❤️ Eres Mi Vida ❤️', '💕 Te Amo mi niña💕', '💖 Eres Mi Sol 💖'
];

function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.innerHTML = '❤️';
    
    // Posición aleatoria horizontal
    const randomX = Math.random() * window.innerWidth;
    heart.style.left = randomX + 'px';
    heart.style.top = window.innerHeight + 'px';
    
    // Duración aleatoria entre 3 y 5 segundos
    const duration = Math.random() * 2 + 3;
    heart.style.animation = `float-up ${duration}s ease-in forwards`;
    
    container.appendChild(heart);
    
    // Eliminar el elemento después de la animación
    setTimeout(() => {
        heart.remove();
    }, duration * 1000);
}

function createLoveText() {
    const text = document.createElement('div');
    text.classList.add('love-text');
    text.innerHTML = phrases[Math.floor(Math.random() * phrases.length)];
    
    // Posición aleatoria
    const randomX = Math.random() * (window.innerWidth - 200);
    const randomY = Math.random() * (window.innerHeight - 100);
    text.style.left = randomX + 'px';
    text.style.top = randomY + 'px';
    
    // Duración aleatoria
    const duration = Math.random() * 1.5 + 2;
    text.style.animation = `fade-in-out ${duration}s ease-in-out forwards`;
    
    container.appendChild(text);
    
    // Eliminar el elemento después de la animación
    setTimeout(() => {
        text.remove();
    }, duration * 1000);
}

// Crear corazones constantemente
setInterval(createHeart, 200.5);

// Crear frases constantemente
setInterval(createLoveText, 1200);