// ============================================
// CLUSTERS: Visualización de agrupaciones
// ============================================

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

let currentUser = { name: "Tú", tech: 50, sports: 50, art: 50, color: "#fbbf24" };

const clusterCanvas = document.getElementById("clusterCanvas");
const clusterCtx = clusterCanvas ? clusterCanvas.getContext("2d") : null;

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
// DIBUJAR CLUSTERS
// ============================================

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
    
    // Etiquetas
    clusterCtx.fillStyle = "#64748b";
    clusterCtx.font = "14px 'Segoe UI'";
    clusterCtx.fillText("💻 Tecnología", width - 110, origin.y - 10);
    clusterCtx.fillText("⚽ Deportes", origin.x + 10, 25);
    
    // Calcular posiciones de todos los usuarios
    const allUsers = [...predefinedUsers, currentUser];
    const positions = allUsers.map(user => ({
        ...user,
        pos: vectorTo2D(user, 3)
    }));
    
    // Contar conexiones
    let connectionCount = 0;
    
    // Dibujar conexiones entre usuarios similares
    positions.forEach((user1, i) => {
        positions.slice(i + 1).forEach(user2 => {
            const similarity = cosineSimilarity(user1, user2);
            if (similarity > 0.7) {
                connectionCount++;
                clusterCtx.strokeStyle = user1.color;
                clusterCtx.globalAlpha = (similarity - 0.7) * 2.5;
                clusterCtx.lineWidth = 2 + (similarity - 0.7) * 6;
                clusterCtx.setLineDash([4, 4]);
                clusterCtx.beginPath();
                clusterCtx.moveTo(origin.x + user1.pos.x, origin.y - user1.pos.y);
                clusterCtx.lineTo(origin.x + user2.pos.x, origin.y - user2.pos.y);
                clusterCtx.stroke();
                clusterCtx.setLineDash([]);
                clusterCtx.globalAlpha = 1;
            }
        });
    });
    
    // Actualizar contador de conexiones
    const connectionsEl = document.getElementById("connectionsCount");
    if (connectionsEl) {
        connectionsEl.textContent = connectionCount;
    }
    
    // Dibujar usuarios
    positions.forEach(user => {
        // Halo de cluster
        clusterCtx.fillStyle = user.color;
        clusterCtx.globalAlpha = 0.12;
        clusterCtx.beginPath();
        clusterCtx.arc(origin.x + user.pos.x, origin.y - user.pos.y, 35, 0, Math.PI * 2);
        clusterCtx.fill();
        clusterCtx.globalAlpha = 1;
        
        // Vector desde el origen
        clusterCtx.strokeStyle = user.color;
        clusterCtx.lineWidth = 2;
        clusterCtx.globalAlpha = 0.6;
        clusterCtx.beginPath();
        clusterCtx.moveTo(origin.x, origin.y);
        clusterCtx.lineTo(origin.x + user.pos.x, origin.y - user.pos.y);
        clusterCtx.stroke();
        clusterCtx.globalAlpha = 1;
        
        // Punto del usuario
        const isCurrentUser = user.name === "Tú";
        const pointSize = isCurrentUser ? 12 : 7;
        
        if (isCurrentUser) {
            // Brillo para el usuario actual
            const gradient = clusterCtx.createRadialGradient(
                origin.x + user.pos.x, origin.y - user.pos.y, 0,
                origin.x + user.pos.x, origin.y - user.pos.y, 18
            );
            gradient.addColorStop(0, user.color);
            gradient.addColorStop(1, 'rgba(251, 191, 36, 0.1)');
            
            clusterCtx.fillStyle = gradient;
            clusterCtx.beginPath();
            clusterCtx.arc(origin.x + user.pos.x, origin.y - user.pos.y, 18, 0, Math.PI * 2);
            clusterCtx.fill();
        }
        
        clusterCtx.fillStyle = user.color;
        clusterCtx.beginPath();
        clusterCtx.arc(origin.x + user.pos.x, origin.y - user.pos.y, pointSize, 0, Math.PI * 2);
        clusterCtx.fill();
        
        // Borde blanco para "Tú"
        if (isCurrentUser) {
            clusterCtx.strokeStyle = "#fff";
            clusterCtx.lineWidth = 2;
            clusterCtx.beginPath();
            clusterCtx.arc(origin.x + user.pos.x, origin.y - user.pos.y, pointSize, 0, Math.PI * 2);
            clusterCtx.stroke();
        }
        
        // Nombre
        clusterCtx.fillStyle = "#e5e7eb";
        clusterCtx.font = isCurrentUser ? "bold 15px 'Segoe UI'" : "13px 'Segoe UI'";
        clusterCtx.fillText(user.name, origin.x + user.pos.x + 14, origin.y - user.pos.y + 5);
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
    
    // Dibujar clusters
    drawClusterVisualization();
});

// Redibujar en resize
window.addEventListener("resize", () => {
    if (clusterCanvas) drawClusterVisualization();
});
