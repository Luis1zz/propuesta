// Variables globales
let clickCount = 0;
let isCelebrationActive = false;

// Elementos del DOM
const btnYes = document.getElementById('btnYes');
const btnNo = document.getElementById('btnNo');
const celebration = document.getElementById('celebration');
const thinkingMessage = document.getElementById('thinkingMessage');

// Efectos de sonido (usando Web Audio API)
function playSound(frequency, duration) {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.value = frequency;
    oscillator.type = 'sine';
    
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + duration);
}

// Función para crear corazones adicionales
function createFloatingHeart() {
    const heart = document.createElement('div');
    heart.className = 'heart floating-heart';
    heart.style.left = Math.random() * 100 + '%';
    heart.style.animationDuration = (Math.random() * 3 + 2) + 's';
    heart.style.opacity = Math.random() * 0.5 + 0.5;
    
    document.querySelector('.hearts-background').appendChild(heart);
    
    // Remover el corazón después de la animación
    setTimeout(() => {
        if (heart.parentNode) {
            heart.parentNode.removeChild(heart);
        }
    }, 5000);
}

// Función para crear confeti personalizado
function createCustomConfetti() {
    const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#f9ca24', '#f0932b', '#eb4d4b', '#6c5ce7'];
    
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.style.position = 'fixed';
        confetti.style.width = '8px';
        confetti.style.height = '8px';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.top = '-10px';
        confetti.style.borderRadius = '50%';
        confetti.style.pointerEvents = 'none';
        confetti.style.zIndex = '9999';
        
        document.body.appendChild(confetti);
        
        // Animación de caída
        const animation = confetti.animate([
            { transform: 'translateY(0) rotate(0deg)', opacity: 1 },
            { transform: `translateY(100vh) rotate(${Math.random() * 720}deg)`, opacity: 0 }
        ], {
            duration: Math.random() * 2000 + 2000,
            easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
        });
        
        animation.onfinish = () => {
            if (confetti.parentNode) {
                confetti.parentNode.removeChild(confetti);
            }
        };
    }
}

// Función para mostrar mensajes aleatorios
function showRomanticMessage() {
    const messages = [
        "Te ectraño demasiaddo",
        "te amo un monton",
        "Gracias por hacerme feliz",
        "Hay que tener gatos los dos",
        "Esepero que todo sea bonito",
        "Solo pienso en ti",
        "pene",
        "hola amor"
    ];
    
    const randomMessage = messages[Math.floor(Math.random() * messages.length)];
    
    // Crear elemento temporal para mostrar el mensaje
    const messageElement = document.createElement('div');
    messageElement.textContent = randomMessage;
    messageElement.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: rgba(255, 255, 255, 0.95);
        padding: 20px 30px;
        border-radius: 15px;
        font-size: 1.2rem;
        color: #e91e63;
        font-weight: 600;
        z-index: 1001;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
        animation: messageAppear 2s ease-out forwards;
    `;
    
    // Agregar animación CSS
    const style = document.createElement('style');
    style.textContent = `
        @keyframes messageAppear {
            0% {
                opacity: 0;
                transform: translate(-50%, -50%) scale(0.5);
            }
            20% {
                opacity: 1;
                transform: translate(-50%, -50%) scale(1.1);
            }
            80% {
                opacity: 1;
                transform: translate(-50%, -50%) scale(1);
            }
            100% {
                opacity: 0;
                transform: translate(-50%, -50%) scale(0.8);
            }
        }
    `;
    document.head.appendChild(style);
    
    document.body.appendChild(messageElement);
    
    setTimeout(() => {
        if (messageElement.parentNode) {
            messageElement.parentNode.removeChild(messageElement);
        }
        if (style.parentNode) {
            style.parentNode.removeChild(style);
        }
    }, 2000);
}

// Función para efecto de vibración en dispositivos móviles
function vibrateDevice() {
    if (navigator.vibrate) {
        navigator.vibrate([100, 50, 100]);
    }
}

// Evento para el botón SÍ
btnYes.addEventListener('click', function() {
    if (isCelebrationActive) return;
    
    isCelebrationActive = true;
    clickCount++;
    
    // Efectos de sonido
    playSound(523.25, 0.2); // Do
    setTimeout(() => playSound(659.25, 0.2), 100); // Mi
    setTimeout(() => playSound(783.99, 0.3), 200); // Sol
    
    // Efectos visuales
    createCustomConfetti();
    vibrateDevice();
    
    // Crear corazones adicionales
    for (let i = 0; i < 10; i++) {
        setTimeout(() => createFloatingHeart(), i * 100);
    }
    
    // Mostrar celebración
    celebration.classList.add('show');
    
    // Efectos adicionales después de un tiempo
    setTimeout(() => {
        showRomanticMessage();
    }, 1500);
    
    setTimeout(() => {
        showRomanticMessage();
    }, 3000);
    
    // Ocultar la tarjeta principal
    document.querySelector('.card').style.display = 'none';
});

// Evento para el botón "Pensar"
btnNo.addEventListener('click', function() {
    clickCount++;
    
    // Efectos de sonido más suaves
    playSound(392.00, 0.3); // Sol más grave
    
    // Efectos visuales
    vibrateDevice();
    createFloatingHeart();
    
    // Mostrar mensaje de pensar
    thinkingMessage.classList.add('show');
    
    // Ocultar mensaje después de 3 segundos
    setTimeout(() => {
        thinkingMessage.classList.remove('show');
    }, 3000);
    
    // Cambiar el texto del botón después de varios clics
    if (clickCount >= 3) {
        btnNo.innerHTML = '<span>¿Segura? 😢</span>';
        btnNo.style.background = 'linear-gradient(45deg, #ff9ff3, #f368e0)';
    }
    
    if (clickCount >= 5) {
        btnNo.innerHTML = '<span>Por favor... 💔</span>';
        btnNo.style.background = 'linear-gradient(45deg, #ff7675, #fd79a8)';
    }
    
    if (clickCount >= 7) {
        btnNo.innerHTML = '<span>¡SÍ! 💖</span>';
        btnNo.style.background = 'linear-gradient(45deg, #ff6b6b, #ff8e8e)';
        btnNo.onclick = btnYes.onclick;
    }
});

// Efectos adicionales al cargar la página
document.addEventListener('DOMContentLoaded', function() {
    // Crear corazones iniciales
    for (let i = 0; i < 3; i++) {
        setTimeout(() => createFloatingHeart(), i * 2000);
    }
    
    // Efecto de entrada para la tarjeta
    const card = document.querySelector('.card');
    card.style.opacity = '0';
    card.style.transform = 'translateY(50px)';
    
    setTimeout(() => {
        card.style.transition = 'all 1s ease-out';
        card.style.opacity = '1';
        card.style.transform = 'translateY(0)';
    }, 500);
    
    // Efecto de parpadeo en el título
    const title = document.querySelector('.title');
    setInterval(() => {
        title.style.transform = 'scale(1.1)';
        setTimeout(() => {
            title.style.transform = 'scale(1)';
        }, 200);
    }, 3000);
});

// Efectos de hover mejorados para móviles
btnYes.addEventListener('touchstart', function() {
    this.style.transform = 'scale(0.95)';
});

btnYes.addEventListener('touchend', function() {
    this.style.transform = 'scale(1)';
});

btnNo.addEventListener('touchstart', function() {
    this.style.transform = 'scale(0.95)';
});

btnNo.addEventListener('touchend', function() {
    this.style.transform = 'scale(1)';
});

// Prevenir zoom en doble tap en iOS
document.addEventListener('touchstart', function(event) {
    if (event.touches.length > 1) {
        event.preventDefault();
    }
});

let lastTouchEnd = 0;
document.addEventListener('touchend', function(event) {
    const now = (new Date()).getTime();
    if (now - lastTouchEnd <= 300) {
        event.preventDefault();
    }
    lastTouchEnd = now;
}, false);

// Función para cerrar mensajes con tap fuera
thinkingMessage.addEventListener('click', function(e) {
    if (e.target === this) {
        this.classList.remove('show');
    }
});

// Efecto de partículas en el fondo
function createParticle() {
    const particle = document.createElement('div');
    particle.style.cssText = `
        position: fixed;
        width: 4px;
        height: 4px;
        background: rgba(255, 182, 193, 0.6);
        border-radius: 50%;
        pointer-events: none;
        z-index: 1;
        left: ${Math.random() * 100}vw;
        top: 100vh;
    `;
    
    document.body.appendChild(particle);
    
    const animation = particle.animate([
        { transform: 'translateY(0) scale(1)', opacity: 1 },
        { transform: `translateY(-100vh) scale(0)`, opacity: 0 }
    ], {
        duration: Math.random() * 3000 + 2000,
        easing: 'ease-out'
    });
    
    animation.onfinish = () => {
        if (particle.parentNode) {
            particle.parentNode.removeChild(particle);
        }
    };
}

// Crear partículas periódicamente
setInterval(createParticle, 1000);
