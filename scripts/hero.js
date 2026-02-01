// ============================================
// DATOS COMPARTIDOS
// ============================================

const predefinedUsers = [
    { name: "Usuario A", tech: 80, sports: 30, art: 20, color: "#38bdf8" },
    { name: "Usuario B", tech: 20, sports: 90, art: 15, color: "#22c55e" },
    { name: "Usuario C", tech: 25, sports: 20, art: 85, color: "#f97316" }
];

let animationProgress = 0;
let isAnimating = true;

// ============================================
// FUNCIONES MATEMÁTICAS
// ============================================

function vectorTo2D(vector, scale = 2) {
    return {
        x: (vector.tech - 50) * scale,
        y: (vector.sports - 50) * scale
    };
}

// ============================================
// HERO CANVAS: Animación inicial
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
    heroCtx.font = "14px 'Segoe UI'";
    heroCtx.fillText("💻 Tecnología →", width - 130, origin.y - 10);
    heroCtx.fillText("↑ ⚽ Deportes", origin.x + 10, 25);
    
    // Dibujar usuarios como vectores con animación
    predefinedUsers.forEach((user, index) => {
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
            const arrowSize = 12;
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
        heroCtx.arc(origin.x + currentX, origin.y + currentY, 7, 0, Math.PI * 2);
        heroCtx.fill();
        
        // Nombre
        if (progress > 0.8) {
            heroCtx.fillStyle = "#e5e7eb";
            heroCtx.font = "bold 15px 'Segoe UI'";
            heroCtx.fillText(user.name, origin.x + currentX + 12, origin.y + currentY - 12);
        }
    });
    
    // Continuar animación
    if (isAnimating && animationProgress < 1.5) {
        animationProgress += 0.01;
        requestAnimationFrame(drawHeroScene);
    }
}

// ============================================
// HOVER INTERACTION
// ============================================

if (heroCanvas) {
    heroCanvas.addEventListener("mousemove", (e) => {
        const rect = heroCanvas.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const origin = { x: heroCanvas.width / 2, y: heroCanvas.height / 2 };
        
        let hoveredUser = null;
        
        predefinedUsers.forEach(user => {
            const pos = vectorTo2D(user, 1.8);
            const distance = Math.sqrt(
                Math.pow(x - (origin.x + pos.x), 2) + 
                Math.pow(y - (origin.y - pos.y), 2)
            );
            
            if (distance < 20) {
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

// ============================================
// INICIALIZACIÓN
// ============================================

document.addEventListener("DOMContentLoaded", () => {
    if (heroCanvas) {
        drawHeroScene();
    }
});
