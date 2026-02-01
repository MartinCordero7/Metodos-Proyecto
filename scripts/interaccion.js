// ============================================
// INTERACCIÓN: Control de vectores con sliders
// ============================================

let currentUser = { name: "Tú", tech: 50, sports: 50, art: 50, color: "#fbbf24" };

const interactionCanvas = document.getElementById("interactionCanvas");
const interactionCtx = interactionCanvas ? interactionCanvas.getContext("2d") : null;

// ============================================
// FUNCIONES MATEMÁTICAS
// ============================================

function vectorTo2D(vector, scale = 2) {
    return {
        x: (vector.tech - 50) * scale,
        y: (vector.sports - 50) * scale
    };
}

function calculateMagnitude(vector) {
    return Math.sqrt(vector.tech ** 2 + vector.sports ** 2 + vector.art ** 2);
}

// ============================================
// DIBUJO DEL CANVAS
// ============================================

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
    [50, 100, 150, 200].forEach((radius, index) => {
        interactionCtx.strokeStyle = "#1e293b";
        interactionCtx.lineWidth = 1;
        interactionCtx.beginPath();
        interactionCtx.arc(origin.x, origin.y, radius, 0, Math.PI * 2);
        interactionCtx.stroke();
        
        // Etiqueta del radio
        if (index % 2 === 0) {
            interactionCtx.fillStyle = "#475569";
            interactionCtx.font = "10px 'Segoe UI'";
            interactionCtx.fillText(Math.round(radius / 2.5), origin.x + radius + 5, origin.y + 5);
        }
    });
    
    // Dibujar usuario actual
    const userPos = vectorTo2D(currentUser, 2.5);
    
    // Línea desde el origen
    interactionCtx.strokeStyle = currentUser.color;
    interactionCtx.lineWidth = 4;
    interactionCtx.setLineDash([]);
    interactionCtx.beginPath();
    interactionCtx.moveTo(origin.x, origin.y);
    interactionCtx.lineTo(origin.x + userPos.x, origin.y - userPos.y);
    interactionCtx.stroke();
    
    // Flecha del vector
    const angle = Math.atan2(-userPos.y, userPos.x);
    const arrowSize = 14;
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
    
    // Punto final con brillo
    const gradient = interactionCtx.createRadialGradient(
        origin.x + userPos.x, origin.y - userPos.y, 0,
        origin.x + userPos.x, origin.y - userPos.y, 12
    );
    gradient.addColorStop(0, currentUser.color);
    gradient.addColorStop(1, 'rgba(251, 191, 36, 0.3)');
    
    interactionCtx.fillStyle = gradient;
    interactionCtx.beginPath();
    interactionCtx.arc(origin.x + userPos.x, origin.y - userPos.y, 12, 0, Math.PI * 2);
    interactionCtx.fill();
    
    interactionCtx.fillStyle = currentUser.color;
    interactionCtx.beginPath();
    interactionCtx.arc(origin.x + userPos.x, origin.y - userPos.y, 8, 0, Math.PI * 2);
    interactionCtx.fill();
    
    // Información del vector
    interactionCtx.fillStyle = "#e5e7eb";
    interactionCtx.font = "bold 16px 'Segoe UI'";
    interactionCtx.fillText("Tu Vector", origin.x + userPos.x + 18, origin.y - userPos.y - 18);
    interactionCtx.font = "13px 'Segoe UI'";
    interactionCtx.fillText(
        `(${currentUser.tech}, ${currentUser.sports}, ${currentUser.art})`,
        origin.x + userPos.x + 18,
        origin.y - userPos.y + 2
    );
}

// ============================================
// ACTUALIZAR VALORES
// ============================================

function updateValues() {
    // Actualizar displays
    document.getElementById("techDisplay").textContent = currentUser.tech;
    document.getElementById("sportsDisplay").textContent = currentUser.sports;
    document.getElementById("artDisplay").textContent = currentUser.art;
    
    // Calcular magnitud
    const magnitude = calculateMagnitude(currentUser);
    document.getElementById("magnitude").textContent = magnitude.toFixed(2);
}

// ============================================
// CONFIGURAR SLIDERS
// ============================================

function setupSliders() {
    const techSlider = document.getElementById("techSlider");
    const sportsSlider = document.getElementById("sportsSlider");
    const artSlider = document.getElementById("artSlider");
    
    if (!techSlider || !sportsSlider || !artSlider) return;
    
    techSlider.addEventListener("input", (e) => {
        currentUser.tech = parseInt(e.target.value);
        document.getElementById("techValue").textContent = e.target.value;
        drawInteractionCanvas();
        updateValues();
    });
    
    sportsSlider.addEventListener("input", (e) => {
        currentUser.sports = parseInt(e.target.value);
        document.getElementById("sportsValue").textContent = e.target.value;
        drawInteractionCanvas();
        updateValues();
    });
    
    artSlider.addEventListener("input", (e) => {
        currentUser.art = parseInt(e.target.value);
        document.getElementById("artValue").textContent = e.target.value;
        drawInteractionCanvas();
        updateValues();
    });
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
    
    // Inicializar canvas y sliders
    setupSliders();
    drawInteractionCanvas();
    updateValues();
});
