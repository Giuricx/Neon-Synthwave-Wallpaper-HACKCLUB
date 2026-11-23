const canvas = document.getElementById("wallpaperCanvas");
const ctx = canvas.getContext("2d");

// risoluzione che si adatta alla finestra
function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener("resize", resize);
resize();

// Gestione movimento mouse
let mouse = { x: canvas.width / 2, y: canvas.height * 0.55 };
window.addEventListener("mousemove", (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
});

// Cielo stellato
const stars = [];
for (let i = 0; i < 180; i++) {
    stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * (canvas.height * 0.55),
        size: Math.random() * 2,
        alpha: Math.random()
    });
}

// Stelle cadenti
let shootingStars = [];
function updateShootingStars() {
    if (Math.random() < 0.02 && shootingStars.length < 3) {
        shootingStars.push({
            x: Math.random() * canvas.width,
            y: Math.random() * (canvas.height * 0.3),
            length: 60 + Math.random() * 80,
            speed: 12 + Math.random() * 8,
            alpha: 1
        });
    }
    for (let i = shootingStars.length - 1; i >= 0; i--) {
        let ss = shootingStars[i];
        ss.x += ss.speed;
        ss.y += ss.speed * 0.5;
        ss.alpha -= 0.02;
        if (ss.alpha <= 0) shootingStars.splice(i, 1);
    }
}

// Particelle che corrono sulla griglia
const gridParticles = [];
for (let i = 0; i < 40; i++) {
    gridParticles.push({
        x: (Math.random() - 0.5) * canvas.width * 2,
        z: Math.random(),
        speed: 0.015 + Math.random() * 0.02
    });
}

let gridOffset = 0;

function animate(timestamp) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Orizzonte influenzato leggermente dalla posizione verticale del mouse
    const targetHorizonY = canvas.height * 0.52 + (mouse.y - canvas.height / 2) * 0.1;
    const horizonY = targetHorizonY;
    const centerX = canvas.width / 2 + (mouse.x - canvas.width / 2) * 0.05;

    // 1. CIELO SFUMATO
    let skyGrad = ctx.createLinearGradient(0, 0, 0, horizonY);
    skyGrad.addColorStop(0, "#030308");
    skyGrad.addColorStop(0.5, "#14050a");
    skyGrad.addColorStop(1, "#360812");
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, canvas.width, horizonY);

    // 2. STELLE
    for (let star of stars) {
        ctx.fillStyle = `rgba(220, 230, 255, ${0.2 + Math.sin(timestamp / 400 + star.alpha * 10) * 0.5})`;
        ctx.fillRect(star.x, star.y, star.size, star.size);
    }

    // 3. STELLE CADENTI
    updateShootingStars();
    ctx.strokeStyle = "rgba(255, 255, 255, 0.8)";
    ctx.lineWidth = 1.5;
    ctx.shadowBlur = 10;
    ctx.shadowColor = "#ff2255";
    for (let ss of shootingStars) {
        ctx.beginPath();
        ctx.moveTo(ss.x, ss.y);
        ctx.lineTo(ss.x - ss.length, ss.y - ss.length * 0.5);
        ctx.stroke();
    }

    // 4. SOLE IN STILE CYBERPUNK
    let sunRadius = Math.min(canvas.width, canvas.height) * 0.17;
    let sunY = horizonY - 20;
    
    let sunGrad = ctx.createLinearGradient(centerX, sunY - sunRadius, centerX, sunY + sunRadius);
    sunGrad.addColorStop(0, "#ffffff");
    sunGrad.addColorStop(0.3, "#ff3355");
    sunGrad.addColorStop(1, "#880022");

    ctx.fillStyle = sunGrad;
    ctx.beginPath();
    ctx.arc(centerX, sunY, sunRadius, Math.PI, 0);
    ctx.fill();

    // Tagli orizzontali sul sole
    ctx.fillStyle = "#14050a";
    let sliceHeight = sunRadius * 0.08;
    let gap = sliceHeight * 0.6;
    for (let y = sunY - sunRadius * 0.2; y < sunY + sunRadius; y += sliceHeight + gap) {
        let sliceW = Math.sqrt(Math.max(0, sunRadius * sunRadius - (y - sunY) * (y - sunY))) * 2;
        ctx.fillRect(centerX - sliceW / 2, y, sliceW, sliceHeight);
    }

    // 5. GRIGLIA
    ctx.fillStyle = "#050205";
    ctx.fillRect(0, horizonY, canvas.width, canvas.height - horizonY);

    gridOffset = (gridOffset + 1.5) % 50;

    // Linee prospettiche diagonali
    ctx.strokeStyle = "#ff1144";
    ctx.lineWidth = 1.2;
    ctx.shadowBlur = 8;
    ctx.shadowColor = "#ff1144";

    for (let i = -12; i <= 12; i++) {
        ctx.beginPath();
        ctx.moveTo(centerX, horizonY);
        ctx.lineTo(centerX + i * (canvas.width * 0.15), canvas.height);
        ctx.stroke();
    }

    // Linee orizzontali
    for (let i = 0; i < 22; i++) {
        let progress = ((i * 45 + gridOffset) / 900);
        if (progress > 1) continue;
        let y = horizonY + Math.pow(progress, 2.2) * (canvas.height - horizonY);
        
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
    }

    // 6. PARTICELLE LUMINOSE SULLA GRIGLIA
    ctx.fillStyle = "#00ffff";
    ctx.shadowColor = "#00ffff";
    ctx.shadowBlur = 12;
    for (let p of gridParticles) {
        p.z -= 0.006;
        if (p.z <= 0) p.z = 1;

        let scale = Math.pow(1 - p.z, 2);
        let py = horizonY + scale * (canvas.height - horizonY);
        let px = centerX + p.x * scale * 1.5;

        ctx.fillRect(px - 2, py - 2, 4, 4);
    }

    // 7. ORIZZONTE LUMINOSO
    let horizonGlow = ctx.createLinearGradient(0, horizonY, 0, horizonY + 45);
    horizonGlow.addColorStop(0, "rgba(255, 50, 100, 0.5)");
    horizonGlow.addColorStop(1, "rgba(255, 50, 100, 0)");
    ctx.fillStyle = horizonGlow;
    ctx.fillRect(0, horizonY, canvas.width, 45);

    // Linea dell'orizzonte
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 2.5;
    ctx.shadowBlur = 20;
    ctx.shadowColor = "#ff2255";
    ctx.beginPath();
    ctx.moveTo(0, horizonY);
    ctx.lineTo(canvas.width, horizonY);
    ctx.stroke();

    ctx.shadowBlur = 0; // Reset
    requestAnimationFrame(animate);
}

requestAnimationFrame(animate);