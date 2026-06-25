// ============================================
// SCRIPT EDWARD-NIGHT - VERSIÓN COMPLETA
// ============================================

// Configuración Matrix
const LINE_COUNT = 30;
const MATRIX_TEXT = "TE AMO ";
const LOVE_CHARS = ["❤", "💖", "💕", "💞", "💝"];

// Elementos interactivos
const centro = document.querySelector('.centro');
const hiddenImage = document.querySelector('.hidden-image');
const audioElement = document.getElementById('backgroundAudio');

// ============================================
// FIRMA EDWARD-NIGHT (mensaje en consola)
// ============================================
console.log('%c⚡ hecho por Edward-Night ⚡', 
            'color: #bf00ff; font-size: 20px; font-weight: bold; text-shadow: 0 0 20px #bf00ff;');
console.log('%c✦ Modo Neón Activado ✦', 
            'color: #00ffff; font-size: 14px; text-shadow: 0 0 10px #00ffff;');

// ============================================
// TUS FUNCIONES ORIGINALES (sin cambios)
// ============================================

// Controlador de clic para el centro
centro.addEventListener('click', () => {
    hiddenImage.classList.toggle('active');
});

// Inicializar Matrix
function initMatrix() {
    const container = document.getElementById('terminal');
    for (let i = 0; i < LINE_COUNT; i++) {
        const line = document.createElement('div');
        line.className = 'text-container';
        line.style.animation = `scroll ${5 + i / 2}s linear infinite`;
        line.style.animationDelay = `${i * 0.3}s`;
        line.textContent = MATRIX_TEXT.repeat(window.innerWidth / 50);
        container.appendChild(line);
    }
}

// Inicializar Love Effect
function initLoveEffect() {
    const container = document.getElementById('loveContainer');
    setInterval(() => {
        const love = document.createElement('div');
        love.className = 'love-text';
        love.style.left = `${Math.random() * 95}vw`;
        love.style.animationDuration = `${Math.random() * 4 + 6}s`;
        love.textContent = LOVE_CHARS[Math.floor(Math.random() * LOVE_CHARS.length)];
        container.appendChild(love);
        setTimeout(() => love.remove(), 10000);
    }, 100);
}

function handleResize() {
    document.querySelectorAll('.text-container').forEach(line => {
        line.textContent = MATRIX_TEXT.repeat(window.innerWidth / 50);
    });
    const centro = document.querySelector('.centro');
    if (centro) {
        centro.style.fontSize = `${Math.min(window.innerWidth, window.innerHeight) * 0.1}px`;
    }
}

// ============================================
// EFECTO ADICIONAL: Cambio de color en la firma
// ============================================
function initFirmaEffect() {
    const firma = document.querySelector('.firma-edward');
    if (firma) {
        setInterval(() => {
            const colores = ['#bf00ff', '#00ffff', '#ff00ff', '#bf00ff'];
            const colorAleatorio = colores[Math.floor(Math.random() * colores.length)];
            firma.style.borderColor = colorAleatorio;
            firma.style.boxShadow = `0 0 30px ${colorAleatorio}, inset 0 0 20px ${colorAleatorio}33`;
        }, 2000);
    }
}

// ============================================
// EFECTO DE ESCRITURA EN TERMINAL (mejorado)
// ============================================
function initTerminalMessages() {
    const terminal = document.getElementById('terminal');
    if (terminal) {
        const messages = [
            '⚡ EDWARD-NIGHT ONLINE',
            '✦ SISTEMA NEON ACTIVADO',
            '❤ MODO AMOR ACTIVADO',
            '✨ FIRMA: Edward-Night'
        ];
        let i = 0;
        // Crear un elemento para el mensaje
        const msgElement = document.createElement('div');
        msgElement.style.position = 'fixed';
        msgElement.style.top = '20px';
        msgElement.style.right = '20px';
        msgElement.style.color = '#00ffff';
        msgElement.style.fontFamily = 'Courier New, monospace';
        msgElement.style.fontSize = '14px';
        msgElement.style.zIndex = '10';
        msgElement.style.background = 'rgba(10, 10, 10, 0.7)';
        msgElement.style.backdropFilter = 'blur(5px)';
        msgElement.style.padding = '10px 15px';
        msgElement.style.borderRadius = '8px';
        msgElement.style.borderRight = '3px solid #bf00ff';
        msgElement.style.boxShadow = '0 0 20px rgba(191, 0, 255, 0.2)';
        msgElement.style.textShadow = '0 0 10px #00ffff';
        document.body.appendChild(msgElement);
        
        setInterval(() => {
            msgElement.textContent = messages[i % messages.length];
            i++;
        }, 3000);
    }
}

// ============================================
// INICIALIZACIÓN
// ============================================

window.addEventListener('load', () => {
    initMatrix();
    initLoveEffect();
    initFirmaEffect();
    initTerminalMessages();
    handleResize();
    
    // Intentar iniciar audio después de la interacción del usuario
    document.body.addEventListener('click', () => {
        if (audioElement) {
            audioElement.play().catch(() => { });
        }
    }, { once: true });
});

window.addEventListener('resize', handleResize);

// ============================================
// MENSAJE DE BIENVENIDA EN CONSOLA
// ============================================
console.log('%c====================================', 'color: #bf00ff');
console.log('%c  ⚡ Edward-Night ⚡', 'color: #ff00ff; font-size: 16px; font-weight: bold;');
console.log('%c  hecho por Edward-Night', 'color: #bf00ff; font-size: 14px;');
console.log('%c  ✦ Sistema Neón Activado ✦', 'color: #00ffff; font-size: 12px;');
console.log('%c====================================', 'color: #bf00ff');