// ============================================
// CONFIGURACIÓN GLOBAL Y DATOS
// ============================================

// Usuarios predefinidos con sus vectores de interés
const predefinedUsers = [
    { name: "Usuario A", tech: 80, sports: 30, art: 20, color: "#38bdf8" },
    { name: "Usuario B", tech: 20, sports: 90, art: 15, color: "#22c55e" },
    { name: "Usuario C", tech: 25, sports: 20, art: 85, color: "#f97316" },
    { name: "Usuario D", tech: 70, sports: 60, art: 40, color: "#a855f7" },
    { name: "Usuario E", tech: 40, sports: 75, art: 30, color: "#eab308" },
    { name: "Usuario F", tech: 15, sports: 25, art: 90, color: "#ec4899" },
    { name: "Usuario G", tech: 85, sports: 40, art: 50, color: "#06b6d4" },
    { name: "Usuario H", tech: 35, sports: 85, art: 25, color: "#84cc16" }
];

// Usuario actual (tú)
let currentUser = { name: "Tú", tech: 50, sports: 50, art: 50, color: "#fbbf24" };

// Contenidos disponibles para recomendar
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

// Variables de animación
let animationProgress = 0;
let isAnimating = true;

// ============================================
// FUNCIONES MATEMÁTICAS
// ============================================

/**
 * Calcula la similitud coseno entre dos vectores
 * Retorna un valor entre 0 (opuestos) y 1 (idénticos)
 */
function cosineSimilarity(v1, v2) {
    const dotProduct = v1.tech * v2.tech + v1.sports * v2.sports + v1.art * v2.art;
    const magnitude1 = Math.sqrt(v1.tech ** 2 + v1.sports ** 2 + v1.art ** 2);
    const magnitude2 = Math.sqrt(v2.tech ** 2 + v2.sports ** 2 + v2.art ** 2);
    
    if (magnitude1 === 0 || magnitude2 === 0) return 0;
    return dotProduct / (magnitude1 * magnitude2);
}

/**
 * Convierte un vector 3D a coordenadas 2D para visualización
 */
function vectorTo2D(vector, scale = 2) {
    // Proyección simplificada: usamos tech y sports como X e Y
    return {
        x: (vector.tech - 50) * scale,
        y: (vector.sports - 50) * scale
    };
}

/**
 * Calcula el ángulo entre dos vectores en grados
 */
function angleBetweenVectors(v1, v2) {
    const similarity = cosineSimilarity(v1, v2);
    return Math.acos(Math.max(-1, Math.min(1, similarity))) * (180 / Math.PI);
}

// ============================================
// HERO SECTION: Animación inicial
// ============================================

const heroCanvas = document.getElementById("vectorCanvas");
const heroCtx = heroCanvas ? heroCanvas.getContext("2d") : null;

function drawHeroScene() {
    if (!heroCtx) return;
    
    const width = heroCanvas.width;
    const height = heroCanvas.height;
    const origin = { x: width / 2, y: height / 2 };
    
    heroCtx.clearRect(0, 0, width, height);
    
    // Dibujar grid
    heroCtx.strokeStyle = "#1e293b";
    heroCtx.lineWidth = 1;
    for (let i = 0; i < width; i += 50) {
        heroCtx.beginPath();
        heroCtx.moveTo(i, 0);
        heroCtx.lineTo(i, height);
        heroCtx.stroke();
    }
    for (let i = 0; i < height; i += 50) {
        heroCtx.beginPath();
        heroCtx.moveTo(0, i);
        heroCtx.lineTo(width, i);
        heroCtx.stroke();
    }
    
    // Dibujar ejes principales
    heroCtx.strokeStyle = "#334155";
    heroCtx.lineWidth = 2;
    heroCtx.beginPath();
    heroCtx.moveTo(0, origin.y);
    heroCtx.lineTo(width, origin.y);
    heroCtx.moveTo(origin.x, 0);
    heroCtx.lineTo(origin.x, height);
    heroCtx.stroke();
    
    // Etiquetas de ejes
    heroCtx.fillStyle = "#64748b";
    heroCtx.font = "12px 'Segoe UI'";
    heroCtx.fillText("Tecnología →", width - 90, origin.y - 10);
    heroCtx.fillText("↑ Deportes", origin.x + 10, 20);
    
    // Dibujar usuarios como vectores con animación
    const displayUsers = predefinedUsers.slice(0, 3);
    displayUsers.forEach((user, index) => {
        const pos = vectorTo2D(user, 1.8);
        const progress = Math.min(1, Math.max(0, animationProgress - index * 0.2));
        
        const currentX = pos.x * progress;
        const currentY = -pos.y * progress;
        
        // Vector
        heroCtx.strokeStyle = user.color;
        heroCtx.lineWidth = 3;
        heroCtx.beginPath();
        heroCtx.moveTo(origin.x, origin.y);
        heroCtx.lineTo(origin.x + currentX, origin.y + currentY);
        heroCtx.stroke();
        
        // Flecha
        if (progress > 0.5) {
            const angle = Math.atan2(currentY, currentX);
            const arrowSize = 10;
            heroCtx.fillStyle = user.color;
            heroCtx.beginPath();
            heroCtx.moveTo(origin.x + currentX, origin.y + currentY);
            heroCtx.lineTo(
                origin.x + currentX - arrowSize * Math.cos(angle - Math.PI / 6),
                origin.y + currentY - arrowSize * Math.sin(angle - Math.PI / 6)
            );
            heroCtx.lineTo(
                origin.x + currentX - arrowSize * Math.cos(angle + Math.PI / 6),
                origin.y + currentY - arrowSize * Math.sin(angle + Math.PI / 6)
            );
            heroCtx.closePath();
            heroCtx.fill();
        }
        
        // Punto final
        heroCtx.fillStyle = user.color;
        heroCtx.beginPath();
        heroCtx.arc(origin.x + currentX, origin.y + currentY, 6, 0, Math.PI * 2);
        heroCtx.fill();
        
        // Nombre
        if (progress > 0.8) {
            heroCtx.fillStyle = "#e5e7eb";
            heroCtx.font = "14px 'Segoe UI'";
            heroCtx.fillText(user.name, origin.x + currentX + 10, origin.y + currentY - 10);
        }
    });
    
    // Continuar animación
    if (isAnimating && animationProgress < 1.5) {
        animationProgress += 0.01;
        requestAnimationFrame(drawHeroScene);
    }
}

// ============================================
// INTERACTION SECTION: Sliders interactivos
// ============================================

const interactionCanvas = document.getElementById("interactionCanvas");
const interactionCtx = interactionCanvas ? interactionCanvas.getContext("2d") : null;

function updateSliders() {
    const techSlider = document.getElementById("techSlider");
    const sportsSlider = document.getElementById("sportsSlider");
    const artSlider = document.getElementById("artSlider");
    
    if (!techSlider || !sportsSlider || !artSlider) return;
    
    techSlider.addEventListener("input", (e) => {
        currentUser.tech = parseInt(e.target.value);
        document.getElementById("techValue").textContent = e.target.value;
        drawInteractionCanvas();
        updateSimilaritySection();
        updateRecommendations();
    });
    
    sportsSlider.addEventListener("input", (e) => {
        currentUser.sports = parseInt(e.target.value);
        document.getElementById("sportsValue").textContent = e.target.value;
        drawInteractionCanvas();
        updateSimilaritySection();
        updateRecommendations();
    });
    
    artSlider.addEventListener("input", (e) => {
        currentUser.art = parseInt(e.target.value);
        document.getElementById("artValue").textContent = e.target.value;
        drawInteractionCanvas();
        updateSimilaritySection();
        updateRecommendations();
    });
}

function drawInteractionCanvas() {
    if (!interactionCtx) return;
    
    const width = interactionCanvas.width;
    const height = interactionCanvas.height;
    const origin = { x: width / 2, y: height / 2 };
    
    interactionCtx.clearRect(0, 0, width, height);
    
    // Dibujar grid
    interactionCtx.strokeStyle = "#1e293b";
    interactionCtx.lineWidth = 1;
    for (let i = 0; i < width; i += 50) {
        interactionCtx.beginPath();
        interactionCtx.moveTo(i, 0);
        interactionCtx.lineTo(i, height);
        interactionCtx.stroke();
    }
    for (let i = 0; i < height; i += 50) {
        interactionCtx.beginPath();
        interactionCtx.moveTo(0, i);
        interactionCtx.lineTo(width, i);
        interactionCtx.stroke();
    }
    
    // Ejes
    interactionCtx.strokeStyle = "#334155";
    interactionCtx.lineWidth = 2;
    interactionCtx.beginPath();
    interactionCtx.moveTo(0, origin.y);
    interactionCtx.lineTo(width, origin.y);
    interactionCtx.moveTo(origin.x, 0);
    interactionCtx.lineTo(origin.x, height);
    interactionCtx.stroke();
    
    // Etiquetas
    interactionCtx.fillStyle = "#64748b";
    interactionCtx.font = "14px 'Segoe UI'";
    interactionCtx.fillText("💻 Tecnología", width - 110, origin.y - 10);
    interactionCtx.fillText("⚽ Deportes", origin.x + 10, 25);
    
    // Círculos de referencia
    [50, 100, 150].forEach((radius) => {
        interactionCtx.strokeStyle = "#1e293b";
        interactionCtx.lineWidth = 1;
        interactionCtx.beginPath();
        interactionCtx.arc(origin.x, origin.y, radius, 0, Math.PI * 2);
        interactionCtx.stroke();
    });
    
    // Dibujar usuario actual
    const userPos = vectorTo2D(currentUser, 2.5);
    
    interactionCtx.strokeStyle = currentUser.color;
    interactionCtx.lineWidth = 4;
    interactionCtx.beginPath();
    interactionCtx.moveTo(origin.x, origin.y);
    interactionCtx.lineTo(origin.x + userPos.x, origin.y - userPos.y);
    interactionCtx.stroke();
    
    // Flecha del vector
    const angle = Math.atan2(-userPos.y, userPos.x);
    const arrowSize = 12;
    interactionCtx.fillStyle = currentUser.color;
    interactionCtx.beginPath();
    interactionCtx.moveTo(origin.x + userPos.x, origin.y - userPos.y);
    interactionCtx.lineTo(
        origin.x + userPos.x - arrowSize * Math.cos(angle - Math.PI / 6),
        origin.y - userPos.y + arrowSize * Math.sin(angle - Math.PI / 6)
    );
    interactionCtx.lineTo(
        origin.x + userPos.x - arrowSize * Math.cos(angle + Math.PI / 6),
        origin.y - userPos.y + arrowSize * Math.sin(angle + Math.PI / 6)
    );
    interactionCtx.closePath();
    interactionCtx.fill();
    
    // Punto
    interactionCtx.beginPath();
    interactionCtx.arc(origin.x + userPos.x, origin.y - userPos.y, 8, 0, Math.PI * 2);
    interactionCtx.fill();
    
    // Información del vector
    interactionCtx.fillStyle = "#e5e7eb";
    interactionCtx.font = "bold 16px 'Segoe UI'";
    interactionCtx.fillText("Tu Vector", origin.x + userPos.x + 15, origin.y - userPos.y - 15);
    interactionCtx.font = "12px 'Segoe UI'";
    interactionCtx.fillText(
        `(${currentUser.tech}, ${currentUser.sports}, ${currentUser.art})`,
        origin.x + userPos.x + 15,
        origin.y - userPos.y + 5
    );
}

// ============================================
// SIMILARITY SECTION: Cálculo de similitud
// ============================================

const similarityCanvas = document.getElementById("similarityCanvas");
const similarityCtx = similarityCanvas ? similarityCanvas.getContext("2d") : null;

function updateSimilaritySection() {
    if (!similarityCtx) return;
    
    const width = similarityCanvas.width;
    const height = similarityCanvas.height;
    const origin = { x: width / 2, y: height / 2 };
    
    similarityCtx.clearRect(0, 0, width, height);
    
    // Grid y ejes
    similarityCtx.strokeStyle = "#1e293b";
    similarityCtx.lineWidth = 1;
    for (let i = 0; i < width; i += 50) {
        similarityCtx.beginPath();
        similarityCtx.moveTo(i, 0);
        similarityCtx.lineTo(i, height);
        similarityCtx.stroke();
    }
    for (let i = 0; i < height; i += 50) {
        similarityCtx.beginPath();
        similarityCtx.moveTo(0, i);
        similarityCtx.lineTo(width, i);
        similarityCtx.stroke();
    }
    
    similarityCtx.strokeStyle = "#334155";
    similarityCtx.lineWidth = 2;
    similarityCtx.beginPath();
    similarityCtx.moveTo(0, origin.y);
    similarityCtx.lineTo(width, origin.y);
    similarityCtx.moveTo(origin.x, 0);
    similarityCtx.lineTo(origin.x, height);
    similarityCtx.stroke();
    
    // Calcular similitudes y dibujar
    const comparisons = predefinedUsers.slice(0, 3);
    const similarities = comparisons.map(user => ({
        user,
        similarity: cosineSimilarity(currentUser, user),
        angle: angleBetweenVectors(currentUser, user)
    }));
    
    // Dibujar arco de similitud
    comparisons.forEach((user, index) => {
        const pos = vectorTo2D(user, 2.2);
        const userPos = vectorTo2D(currentUser, 2.2);
        const sim = similarities[index].similarity;
        
        // Línea de conexión con opacidad según similitud
        similarityCtx.strokeStyle = user.color;
        similarityCtx.globalAlpha = 0.3 + sim * 0.7;
        similarityCtx.lineWidth = 2 + sim * 3;
        similarityCtx.setLineDash([5, 5]);
        similarityCtx.beginPath();
        similarityCtx.moveTo(origin.x + userPos.x, origin.y - userPos.y);
        similarityCtx.lineTo(origin.x + pos.x, origin.y - pos.y);
        similarityCtx.stroke();
        similarityCtx.setLineDash([]);
        similarityCtx.globalAlpha = 1;
        
        // Vector del usuario
        similarityCtx.strokeStyle = user.color;
        similarityCtx.lineWidth = 3;
        similarityCtx.beginPath();
        similarityCtx.moveTo(origin.x, origin.y);
        similarityCtx.lineTo(origin.x + pos.x, origin.y - pos.y);
        similarityCtx.stroke();
        
        // Punto
        similarityCtx.fillStyle = user.color;
        similarityCtx.beginPath();
        similarityCtx.arc(origin.x + pos.x, origin.y - pos.y, 6, 0, Math.PI * 2);
        similarityCtx.fill();
        
        // Nombre
        similarityCtx.fillStyle = "#e5e7eb";
        similarityCtx.font = "14px 'Segoe UI'";
        similarityCtx.fillText(user.name, origin.x + pos.x + 10, origin.y - pos.y - 10);
    });
    
    // Tu vector
    const userPos = vectorTo2D(currentUser, 2.2);
    similarityCtx.strokeStyle = currentUser.color;
    similarityCtx.lineWidth = 4;
    similarityCtx.beginPath();
    similarityCtx.moveTo(origin.x, origin.y);
    similarityCtx.lineTo(origin.x + userPos.x, origin.y - userPos.y);
    similarityCtx.stroke();
    
    similarityCtx.fillStyle = currentUser.color;
    similarityCtx.beginPath();
    similarityCtx.arc(origin.x + userPos.x, origin.y - userPos.y, 8, 0, Math.PI * 2);
    similarityCtx.fill();
    
    similarityCtx.fillStyle = "#e5e7eb";
    similarityCtx.font = "bold 16px 'Segoe UI'";
    similarityCtx.fillText("Tú", origin.x + userPos.x + 12, origin.y - userPos.y + 5);
    
    // Actualizar panel de resultados
    const resultsDiv = document.getElementById("similarityResults");
    if (resultsDiv) {
        resultsDiv.innerHTML = similarities
            .sort((a, b) => b.similarity - a.similarity)
            .map(s => `
                <div class="similarity-item" style="border-left: 4px solid ${s.user.color};">
                    <div class="sim-user">${s.user.name}</div>
                    <div class="sim-value">${(s.similarity * 100).toFixed(1)}% similar</div>
                    <div class="sim-angle">Ángulo: ${s.angle.toFixed(1)}°</div>
                </div>
            `).join('');
    }
}

// ============================================
// RECOMMENDATION SECTION: Sistema de recomendación
// ============================================

function updateRecommendations() {
    // Calcular similitudes con cada contenido
    const recommendations = contents.map(content => ({
        ...content,
        similarity: cosineSimilarity(currentUser, content)
    })).sort((a, b) => b.similarity - a.similarity).slice(0, 5);
    
    // Actualizar UI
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
    
    // Actualizar canvas del perfil de usuario
    const profileCanvas = document.getElementById("userProfileCanvas");
    if (profileCanvas) {
        const ctx = profileCanvas.getContext("2d");
        const width = profileCanvas.width;
        const height = profileCanvas.height;
        const origin = { x: width / 2, y: height / 2 };
        
        ctx.clearRect(0, 0, width, height);
        
        // Ejes
        ctx.strokeStyle = "#334155";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(0, origin.y);
        ctx.lineTo(width, origin.y);
        ctx.moveTo(origin.x, 0);
        ctx.lineTo(origin.x, height);
        ctx.stroke();
        
        // Vector del usuario
        const userPos = vectorTo2D(currentUser, 1.2);
        ctx.strokeStyle = currentUser.color;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(origin.x, origin.y);
        ctx.lineTo(origin.x + userPos.x, origin.y - userPos.y);
        ctx.stroke();
        
        ctx.fillStyle = currentUser.color;
        ctx.beginPath();
        ctx.arc(origin.x + userPos.x, origin.y - userPos.y, 6, 0, Math.PI * 2);
        ctx.fill();
    }
    
    // Actualizar vector display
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
// CLUSTER SECTION: Visualización de grupos
// ============================================

const clusterCanvas = document.getElementById("clusterCanvas");
const clusterCtx = clusterCanvas ? clusterCanvas.getContext("2d") : null;

function drawClusterVisualization() {
    if (!clusterCtx) return;
    
    const width = clusterCanvas.width;
    const height = clusterCanvas.height;
    const origin = { x: width / 2, y: height / 2 };
    
    clusterCtx.clearRect(0, 0, width, height);
    
    // Grid
    clusterCtx.strokeStyle = "#1e293b";
    clusterCtx.lineWidth = 1;
    for (let i = 0; i < width; i += 50) {
        clusterCtx.beginPath();
        clusterCtx.moveTo(i, 0);
        clusterCtx.lineTo(i, height);
        clusterCtx.stroke();
    }
    for (let i = 0; i < height; i += 50) {
        clusterCtx.beginPath();
        clusterCtx.moveTo(0, i);
        clusterCtx.lineTo(width, i);
        clusterCtx.stroke();
    }
    
    // Ejes
    clusterCtx.strokeStyle = "#334155";
    clusterCtx.lineWidth = 2;
    clusterCtx.beginPath();
    clusterCtx.moveTo(0, origin.y);
    clusterCtx.lineTo(width, origin.y);
    clusterCtx.moveTo(origin.x, 0);
    clusterCtx.lineTo(origin.x, height);
    clusterCtx.stroke();
    
    // Calcular posiciones de todos los usuarios
    const allUsers = [...predefinedUsers, currentUser];
    const positions = allUsers.map(user => ({
        ...user,
        pos: vectorTo2D(user, 2.8)
    }));
    
    // Dibujar conexiones entre usuarios similares
    positions.forEach((user1, i) => {
        positions.slice(i + 1).forEach(user2 => {
            const similarity = cosineSimilarity(user1, user2);
            if (similarity > 0.7) {
                clusterCtx.strokeStyle = user1.color;
                clusterCtx.globalAlpha = (similarity - 0.7) * 2;
                clusterCtx.lineWidth = 2;
                clusterCtx.setLineDash([3, 3]);
                clusterCtx.beginPath();
                clusterCtx.moveTo(origin.x + user1.pos.x, origin.y - user1.pos.y);
                clusterCtx.lineTo(origin.x + user2.pos.x, origin.y - user2.pos.y);
                clusterCtx.stroke();
                clusterCtx.setLineDash([]);
                clusterCtx.globalAlpha = 1;
            }
        });
    });
    
    // Dibujar usuarios
    positions.forEach(user => {
        // Halo de cluster
        clusterCtx.fillStyle = user.color;
        clusterCtx.globalAlpha = 0.1;
        clusterCtx.beginPath();
        clusterCtx.arc(origin.x + user.pos.x, origin.y - user.pos.y, 30, 0, Math.PI * 2);
        clusterCtx.fill();
        clusterCtx.globalAlpha = 1;
        
        // Vector
        clusterCtx.strokeStyle = user.color;
        clusterCtx.lineWidth = 2;
        clusterCtx.beginPath();
        clusterCtx.moveTo(origin.x, origin.y);
        clusterCtx.lineTo(origin.x + user.pos.x, origin.y - user.pos.y);
        clusterCtx.stroke();
        
        // Punto
        clusterCtx.fillStyle = user.color;
        clusterCtx.beginPath();
        clusterCtx.arc(origin.x + user.pos.x, origin.y - user.pos.y, user.name === "Tú" ? 10 : 6, 0, Math.PI * 2);
        clusterCtx.fill();
        
        // Borde blanco para "Tú"
        if (user.name === "Tú") {
            clusterCtx.strokeStyle = "#fff";
            clusterCtx.lineWidth = 2;
            clusterCtx.beginPath();
            clusterCtx.arc(origin.x + user.pos.x, origin.y - user.pos.y, 10, 0, Math.PI * 2);
            clusterCtx.stroke();
        }
        
        // Nombre
        clusterCtx.fillStyle = "#e5e7eb";
        clusterCtx.font = user.name === "Tú" ? "bold 14px 'Segoe UI'" : "12px 'Segoe UI'";
        clusterCtx.fillText(user.name, origin.x + user.pos.x + 12, origin.y - user.pos.y + 4);
    });
}

// ============================================
// INICIALIZACIÓN Y EVENT LISTENERS
// ============================================

document.addEventListener("DOMContentLoaded", () => {
    // Iniciar animación del hero
    if (heroCanvas) {
        drawHeroScene();
    }
    
    // Configurar sliders
    updateSliders();
    
    // Dibujar canvas de interacción inicial
    if (interactionCanvas) {
        drawInteractionCanvas();
    }
    
    // Actualizar sección de similitud
    updateSimilaritySection();
    
    // Generar recomendaciones iniciales
    updateRecommendations();
    
    // Dibujar clusters
    if (clusterCanvas) {
        drawClusterVisualization();
    }
    
    // Botón de explorar
    const exploreBtn = document.getElementById("exploreBtn");
    if (exploreBtn) {
        exploreBtn.addEventListener("click", () => {
            document.querySelector(".explanation-section").scrollIntoView({ 
                behavior: "smooth" 
            });
        });
    }
    
    // ============================================
    // MENÚ HAMBURGUESA
    // ============================================
    
    const hamburger = document.querySelector(".hamburger");
    const navMenu = document.querySelector(".nav-menu");
    const navLinks = document.querySelectorAll(".nav-link");
    
    if (hamburger) {
        hamburger.addEventListener("click", () => {
            hamburger.classList.toggle("active");
            navMenu.classList.toggle("active");
        });
    }
    
    // Cerrar menú al hacer click en un enlace
    navLinks.forEach(link => {
        link.addEventListener("click", () => {
            hamburger.classList.remove("active");
            navMenu.classList.remove("active");
        });
    });
    
    // Cerrar menú al hacer scroll
    let lastScrollTop = 0;
    window.addEventListener("scroll", () => {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        if (Math.abs(scrollTop - lastScrollTop) > 50) {
            hamburger.classList.remove("active");
            navMenu.classList.remove("active");
        }
        lastScrollTop = scrollTop;
        
        // Resaltar sección activa en el navbar
        highlightActiveSection();
    });
    
    // ============================================
    // RESALTAR SECCIÓN ACTIVA
    // ============================================
    
    function highlightActiveSection() {
        const sections = document.querySelectorAll("section[id]");
        const scrollY = window.pageYOffset;
        
        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 100;
            const sectionId = section.getAttribute("id");
            const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
            
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLinks.forEach(link => link.classList.remove("active"));
                if (navLink) navLink.classList.add("active");
            }
        });
    }
    
    // Hover en canvas del hero
    if (heroCanvas) {
        heroCanvas.addEventListener("mousemove", (e) => {
            const rect = heroCanvas.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const origin = { x: heroCanvas.width / 2, y: heroCanvas.height / 2 };
            
            const displayUsers = predefinedUsers.slice(0, 3);
            let hoveredUser = null;
            
            displayUsers.forEach(user => {
                const pos = vectorTo2D(user, 1.8);
                const distance = Math.sqrt(
                    Math.pow(x - (origin.x + pos.x), 2) + 
                    Math.pow(y - (origin.y - pos.y), 2)
                );
                
                if (distance < 15) {
                    hoveredUser = user;
                }
            });
            
            const infoDiv = document.getElementById("vectorInfo");
            if (infoDiv) {
                if (hoveredUser) {
                    infoDiv.innerHTML = `
                        <strong>${hoveredUser.name}</strong><br>
                        💻 Tecnología: ${hoveredUser.tech}<br>
                        ⚽ Deportes: ${hoveredUser.sports}<br>
                        🎨 Arte: ${hoveredUser.art}
                    `;
                    infoDiv.style.display = "block";
                    heroCanvas.style.cursor = "pointer";
                } else {
                    infoDiv.style.display = "none";
                    heroCanvas.style.cursor = "default";
                }
            }
        });
    }
});

// Redibujar clusters cuando cambian los intereses
window.addEventListener("resize", () => {
    if (clusterCanvas) drawClusterVisualization();
});
