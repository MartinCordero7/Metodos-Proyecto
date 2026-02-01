// ============================================
// SIMILITUD: Cálculo vectorial
// ============================================

const predefinedUsers = [
    { name: "Usuario A", tech: 80, sports: 30, art: 20, color: "#38bdf8" },
    { name: "Usuario B", tech: 20, sports: 90, art: 15, color: "#22c55e" },
    { name: "Usuario C", tech: 25, sports: 20, art: 85, color: "#f97316" }
];

let currentUser = { name: "Tú", tech: 50, sports: 50, art: 50, color: "#fbbf24" };

const similarityCanvas = document.getElementById("similarityCanvas");
const similarityCtx = similarityCanvas ? similarityCanvas.getContext("2d") : null;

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

function angleBetweenVectors(v1, v2) {
    const similarity = cosineSimilarity(v1, v2);
    return Math.acos(Math.max(-1, Math.min(1, similarity))) * (180 / Math.PI);
}

// ============================================
// DIBUJO DEL CANVAS
// ============================================

function drawSimilarityCanvas() {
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
    
    // Etiquetas
    similarityCtx.fillStyle = "#64748b";
    similarityCtx.font = "14px 'Segoe UI'";
    similarityCtx.fillText("💻 Tecnología", width - 110, origin.y - 10);
    similarityCtx.fillText("⚽ Deportes", origin.x + 10, 25);
    
    // Calcular similitudes
    const similarities = predefinedUsers.map(user => ({
        user,
        similarity: cosineSimilarity(currentUser, user),
        angle: angleBetweenVectors(currentUser, user)
    }));
    
    // Dibujar conexiones y usuarios
    predefinedUsers.forEach((user, index) => {
        const pos = vectorTo2D(user, 2.2);
        const userPos = vectorTo2D(currentUser, 2.2);
        const sim = similarities[index].similarity;
        
        // Línea de conexión con opacidad según similitud
        similarityCtx.strokeStyle = user.color;
        similarityCtx.globalAlpha = 0.2 + sim * 0.6;
        similarityCtx.lineWidth = 2 + sim * 4;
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
        similarityCtx.arc(origin.x + pos.x, origin.y - pos.y, 7, 0, Math.PI * 2);
        similarityCtx.fill();
        
        // Nombre
        similarityCtx.fillStyle = "#e5e7eb";
        similarityCtx.font = "bold 14px 'Segoe UI'";
        similarityCtx.fillText(user.name, origin.x + pos.x + 12, origin.y - pos.y - 12);
    });
    
    // Tu vector
    const userPos = vectorTo2D(currentUser, 2.2);
    similarityCtx.strokeStyle = currentUser.color;
    similarityCtx.lineWidth = 4;
    similarityCtx.beginPath();
    similarityCtx.moveTo(origin.x, origin.y);
    similarityCtx.lineTo(origin.x + userPos.x, origin.y - userPos.y);
    similarityCtx.stroke();
    
    // Punto del usuario con brillo
    const gradient = similarityCtx.createRadialGradient(
        origin.x + userPos.x, origin.y - userPos.y, 0,
        origin.x + userPos.x, origin.y - userPos.y, 15
    );
    gradient.addColorStop(0, currentUser.color);
    gradient.addColorStop(1, 'rgba(251, 191, 36, 0.2)');
    
    similarityCtx.fillStyle = gradient;
    similarityCtx.beginPath();
    similarityCtx.arc(origin.x + userPos.x, origin.y - userPos.y, 15, 0, Math.PI * 2);
    similarityCtx.fill();
    
    similarityCtx.fillStyle = currentUser.color;
    similarityCtx.beginPath();
    similarityCtx.arc(origin.x + userPos.x, origin.y - userPos.y, 9, 0, Math.PI * 2);
    similarityCtx.fill();
    
    similarityCtx.fillStyle = "#e5e7eb";
    similarityCtx.font = "bold 16px 'Segoe UI'";
    similarityCtx.fillText("Tú", origin.x + userPos.x + 14, origin.y - userPos.y + 6);
    
    // Actualizar panel de resultados
    updateSimilarityResults(similarities);
}

// ============================================
// ACTUALIZAR RESULTADOS
// ============================================

function updateSimilarityResults(similarities) {
    const resultsDiv = document.getElementById("similarityResults");
    if (!resultsDiv) return;
    
    resultsDiv.innerHTML = similarities
        .sort((a, b) => b.similarity - a.similarity)
        .map(s => `
            <div class="similarity-item" style="border-left: 4px solid ${s.user.color};">
                <div class="sim-user">${s.user.name}</div>
                <div class="sim-value">${(s.similarity * 100).toFixed(1)}% similar</div>
                <div class="sim-angle">Ángulo: ${s.angle.toFixed(1)}°</div>
                <div class="sim-bar">
                    <div class="sim-bar-fill" style="width: ${s.similarity * 100}%; background: ${s.user.color};"></div>
                </div>
            </div>
        `).join('');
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
    
    // Dibujar canvas inicial
    drawSimilarityCanvas();
    
    // Permitir cambios interactivos (opcional)
    // Podrías agregar controles para modificar currentUser aquí
});
