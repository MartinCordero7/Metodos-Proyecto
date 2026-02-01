// ============================================
// RECOMENDACIÓN: Sistema de recomendación
// ============================================

let currentUser = { name: "Tú", tech: 50, sports: 50, art: 50, color: "#fbbf24" };

const contents = [
    { id: 1, title: "Tutorial de Machine Learning", type: "Video", tech: 95, sports: 10, art: 20, img: "💻" },
    { id: 2, title: "Campeonato Mundial de Fútbol", type: "Evento", tech: 15, sports: 95, art: 10, img: "⚽" },
    { id: 3, title: "Exposición de Arte Moderno", type: "Galería", tech: 10, sports: 5, art: 95, img: "🎨" },
    { id: 4, title: "Desarrollo de Apps Móviles", type: "Curso", tech: 90, sports: 5, art: 15, img: "📱" },
    { id: 5, title: "NBA Highlights", type: "Video", tech: 10, sports: 90, art: 15, img: "🏀" },
    { id: 6, title: "Fotografía Digital Avanzada", type: "Curso", tech: 60, sports: 10, art: 80, img: "📷" },
    { id: 7, title: "Inteligencia Artificial Generativa", type: "Artículo", tech: 95, sports: 5, art: 40, img: "🤖" },
    { id: 8, title: "Olimpiadas de Tokio", type: "Documental", tech: 15, sports: 90, art: 20, img: "🏅" },
    { id: 9, title: "Diseño UX/UI Moderno", type: "Taller", tech: 70, sports: 5, art: 85, img: "🎯" },
    { id: 10, title: "Ciberseguridad Práctica", type: "Curso", tech: 90, sports: 10, art: 10, img: "🔒" }
];

const userProfileCanvas = document.getElementById("userProfileCanvas");
const userProfileCtx = userProfileCanvas ? userProfileCanvas.getContext("2d") : null;

// ============================================
// FUNCIONES MATEMÁTICAS
// ============================================

function cosineSimilarity(v1, v2) {
    const dotProduct = v1.tech * v2.tech + v1.sports * v2.sports + v1.art * v2.art;
    const magnitude1 = Math.sqrt(v1.tech ** 2 + v1.sports ** 2 + v1.art ** 2);
    const magnitude2 = Math.sqrt(v2.tech ** 2 + v2.sports ** 2 + v2.art ** 2);
    
    if (magnitude1 === 0 || magnitude2 === 0) return 0;
    return dotProduct / (magnitude1 * magnitude2);
}

function vectorTo2D(vector, scale = 2) {
    return {
        x: (vector.tech - 50) * scale,
        y: (vector.sports - 50) * scale
    };
}

// ============================================
// DIBUJAR PERFIL DE USUARIO
// ============================================

function drawUserProfile() {
    if (!userProfileCtx) return;
    
    const width = userProfileCanvas.width;
    const height = userProfileCanvas.height;
    const origin = { x: width / 2, y: height / 2 };
    
    userProfileCtx.clearRect(0, 0, width, height);
    
    // Ejes
    userProfileCtx.strokeStyle = "#334155";
    userProfileCtx.lineWidth = 1;
    userProfileCtx.beginPath();
    userProfileCtx.moveTo(0, origin.y);
    userProfileCtx.lineTo(width, origin.y);
    userProfileCtx.moveTo(origin.x, 0);
    userProfileCtx.lineTo(origin.x, height);
    userProfileCtx.stroke();
    
    // Círculos de referencia
    [40, 80, 120].forEach(radius => {
        userProfileCtx.strokeStyle = "#1e293b";
        userProfileCtx.lineWidth = 1;
        userProfileCtx.beginPath();
        userProfileCtx.arc(origin.x, origin.y, radius, 0, Math.PI * 2);
        userProfileCtx.stroke();
    });
    
    // Vector del usuario
    const userPos = vectorTo2D(currentUser, 1.2);
    userProfileCtx.strokeStyle = currentUser.color;
    userProfileCtx.lineWidth = 4;
    userProfileCtx.beginPath();
    userProfileCtx.moveTo(origin.x, origin.y);
    userProfileCtx.lineTo(origin.x + userPos.x, origin.y - userPos.y);
    userProfileCtx.stroke();
    
    // Punto con brillo
    const gradient = userProfileCtx.createRadialGradient(
        origin.x + userPos.x, origin.y - userPos.y, 0,
        origin.x + userPos.x, origin.y - userPos.y, 12
    );
    gradient.addColorStop(0, currentUser.color);
    gradient.addColorStop(1, 'rgba(251, 191, 36, 0.2)');
    
    userProfileCtx.fillStyle = gradient;
    userProfileCtx.beginPath();
    userProfileCtx.arc(origin.x + userPos.x, origin.y - userPos.y, 12, 0, Math.PI * 2);
    userProfileCtx.fill();
    
    userProfileCtx.fillStyle = currentUser.color;
    userProfileCtx.beginPath();
    userProfileCtx.arc(origin.x + userPos.x, origin.y - userPos.y, 7, 0, Math.PI * 2);
    userProfileCtx.fill();
}

// ============================================
// ACTUALIZAR RECOMENDACIONES
// ============================================

function updateRecommendations() {
    const recommendations = contents.map(content => ({
        ...content,
        similarity: cosineSimilarity(currentUser, content)
    })).sort((a, b) => b.similarity - a.similarity);
    
    const cardsDiv = document.getElementById("recommendationCards");
    if (cardsDiv) {
        cardsDiv.innerHTML = recommendations.map((rec, index) => `
            <div class="recommendation-card">
                <div class="card-rank">#${index + 1}</div>
                <div class="card-emoji">${rec.img}</div>
                <h4>${rec.title}</h4>
                <p class="card-type">${rec.type}</p>
                <div class="similarity-bar">
                    <div class="similarity-fill" style="width: ${rec.similarity * 100}%"></div>
                </div>
                <p class="similarity-text">${(rec.similarity * 100).toFixed(1)}% de coincidencia</p>
                <div class="card-vector">
                    <span>💻 ${rec.tech}</span>
                    <span>⚽ ${rec.sports}</span>
                    <span>🎨 ${rec.art}</span>
                </div>
            </div>
        `).join('');
    }
    
    // Actualizar display del vector
    const vectorDisplay = document.getElementById("userVector");
    if (vectorDisplay) {
        vectorDisplay.innerHTML = `
            <div><strong>Tu vector:</strong> (${currentUser.tech}, ${currentUser.sports}, ${currentUser.art})</div>
            <div class="vector-breakdown">
                <div>💻 Tecnología: ${currentUser.tech}%</div>
                <div>⚽ Deportes: ${currentUser.sports}%</div>
                <div>🎨 Arte: ${currentUser.art}%</div>
            </div>
        `;
    }
}

// ============================================
// BOTONES DE ACCIÓN
// ============================================

function setupButtons() {
    const randomizeBtn = document.getElementById("randomizeBtn");
    const resetBtn = document.getElementById("resetBtn");
    
    if (randomizeBtn) {
        randomizeBtn.addEventListener("click", () => {
            currentUser.tech = Math.floor(Math.random() * 101);
            currentUser.sports = Math.floor(Math.random() * 101);
            currentUser.art = Math.floor(Math.random() * 101);
            drawUserProfile();
            updateRecommendations();
        });
    }
    
    if (resetBtn) {
        resetBtn.addEventListener("click", () => {
            currentUser.tech = 50;
            currentUser.sports = 50;
            currentUser.art = 50;
            drawUserProfile();
            updateRecommendations();
        });
    }
}

// ============================================
// INICIALIZACIÓN
// ============================================

document.addEventListener("DOMContentLoaded", () => {
    // Configurar menú hamburguesa
    const hamburger = document.querySelector(".hamburger");
    const navMenu = document.querySelector(".nav-menu");
    const navLinks = document.querySelectorAll(".nav-link");
    
    if (hamburger) {
        hamburger.addEventListener("click", () => {
            hamburger.classList.toggle("active");
            navMenu.classList.toggle("active");
        });
    }
    
    navLinks.forEach(link => {
        link.addEventListener("click", () => {
            if (hamburger) hamburger.classList.remove("active");
            if (navMenu) navMenu.classList.remove("active");
        });
    });
    
    // Inicializar
    drawUserProfile();
    updateRecommendations();
    setupButtons();
});
