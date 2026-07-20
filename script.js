const canvas = document.getElementById('fireworks-canvas');
const ctx = canvas.getContext('2d');
let fireworksActive = false;
let particles = [];
let isCakeAnimated = false; // ตัวเช็คว่าเค้กเล่นไปหรือยัง

function resizeCanvas() { canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

class Particle {
    constructor(x, y, color) {
        this.x = x; this.y = y; this.color = color;
        this.radius = Math.random() * 2 + 1;
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 3.5 + 1.5;
        this.vx = Math.cos(angle) * speed; this.vy = Math.sin(angle) * speed;
        this.gravity = 0.05; this.alpha = 1; this.decay = Math.random() * 0.012 + 0.012;
    }
    draw() { ctx.save(); ctx.globalAlpha = this.alpha; ctx.beginPath(); ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2); ctx.fillStyle = this.color; ctx.fill(); ctx.restore(); }
    update() { this.vx *= 0.98; this.vy *= 0.98; this.vy += this.gravity; this.x += this.vx; this.y += this.vy; this.alpha -= this.decay; }
}

function spawnFirework() {
    const x = Math.random() * canvas.width; const y = Math.random() * (canvas.height * 0.4) + (canvas.height * 0.15);
    const colors = ['#ff4081', '#00e5ff', '#ffea00', '#aa00ff', '#00e676'];
    const color = colors[Math.floor(Math.random() * colors.length)];
    for (let i = 0; i < 35; i++) particles.push(new Particle(x, y, color));
}

function fireworkLoop() {
    if (!fireworksActive) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (Math.random() < 0.035) spawnFirework();
    for (let i = particles.length - 1; i >= 0; i--) {
        particles[i].update();
        if (particles[i].alpha <= 0) particles.splice(i, 1); else particles[i].draw();
    }
    requestAnimationFrame(fireworkLoop);
}

function createStars() {
    const container = document.getElementById('stars-bg');
    for (let i = 0; i < 25; i++) {
        let star = document.createElement('div'); star.className = 'twinkle-star';
        star.style.left = Math.random() * 100 + 'vw'; star.style.top = Math.random() * 70 + 'vh';
        let size = Math.random() * 3 + 2; star.style.width = size + 'px'; star.style.height = size + 'px';
        star.style.animationDelay = Math.random() * 4 + 's'; star.style.animationDuration = (Math.random() * 3 + 2) + 's';
        container.appendChild(star);
    }
}

function createHearts() {
    const container = document.getElementById('hearts-bg');
    for(let i = 0; i < 18; i++) {
        let heart = document.createElement('div'); heart.className = 'heart';
        heart.style.left = Math.random() * 100 + 'vw'; heart.style.animationDuration = (Math.random() * 5 + 5) + 's'; heart.style.animationDelay = Math.random() * 5 + 's';
        let scale = Math.random() * 0.4 + 0.6; heart.style.transform = `scale(${scale}) rotate(-45deg)`; container.appendChild(heart);
    }
}

const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

async function animateCake() {
    if(isCakeAnimated) return; // ป้องกันการรันซ้ำ
    isCakeAnimated = true;
    
    const drop = document.getElementById('drop');
    const candle = document.getElementById('candle');
    const flame = document.getElementById('flame');
    const greeting = document.getElementById('greeting');
    const nextBtn = document.getElementById('next-btn');
    const creamWrapper = document.getElementById('cream-wrapper');

    const steps = [
        { id: 'layer1', color: '#5d4037', height: '42px', dropTarget: 290 },
        { id: 'layer2', color: '#f06292', height: '42px', dropTarget: 248 },
        { id: 'layer3', color: '#5d4037', height: '42px', dropTarget: 206 }
    ];

    await sleep(800);

    for (let step of steps) {
        drop.style.backgroundColor = step.color; drop.style.transition = 'none'; drop.style.top = '-50px'; drop.style.opacity = '1'; drop.style.transform = 'scale(1)';
        await sleep(50);
        drop.style.transition = 'top 0.42s cubic-bezier(0.55, 0.055, 0.675, 0.19)'; drop.style.top = step.dropTarget + 'px';
        await sleep(420);
        drop.style.transition = 'transform 0.15s ease-out, opacity 0.15s'; drop.style.transform = 'scale(2.5, 0.1)'; drop.style.opacity = '0';
        document.getElementById(step.id).style.height = step.height;
        await sleep(350);
    }

    creamWrapper.style.transform = 'scaleY(1)';
    await sleep(700);

    drop.style.backgroundColor = '#ffffff'; 
    drop.style.transition = 'none'; drop.style.top = '-50px'; drop.style.opacity = '1'; drop.style.transform = 'scale(1)';
    await sleep(50);
    drop.style.transition = 'top 0.4s cubic-bezier(0.55, 0.055, 0.675, 0.19)'; drop.style.top = '195px'; 
    await sleep(400);
    drop.style.transition = 'transform 0.15s ease-out, opacity 0.15s'; drop.style.transform = 'scale(2, 0.1)'; drop.style.opacity = '0';
    await sleep(150);

    candle.style.transition = 'transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275), opacity 0.2s';
    candle.style.opacity = '1'; candle.style.transform = 'scaleY(1)'; 
    await sleep(550);

    flame.style.opacity = '1';
    await sleep(300);

    greeting.style.opacity = '1'; greeting.style.transform = 'translateY(0)';
    fireworksActive = true; fireworkLoop();
    await sleep(600);

    nextBtn.style.opacity = '1'; nextBtn.style.transform = 'scale(1)';
}

// ฟังก์ชันเริ่มเล่นเพลง (หน้าที่ 1)
function startMusic() {
    const audio = document.getElementById('bg-music');
    // คำสั่งให้เล่นเพลง
    audio.play().catch(e => console.log("เบราว์เซอร์บล็อกเพลง: ", e));
    
    // ซ่อนปุ่มเริ่มเพลง
    document.getElementById('start-music-btn').style.display = 'none';
    // แสดงคำว่า แตะหน้าจอเพื่อไปต่อ
    document.getElementById('tap-to-continue').style.display = 'flex';
}

// ไปหน้าที่ 2 (หน้าเค้ก)
function goToPage2() {
    document.getElementById('page1').classList.remove('active');
    document.getElementById('page2').classList.add('active');
    // ให้เริ่มอนิเมชันเค้กหลังจากเข้ามาหน้า 2 แล้ว
    setTimeout(animateCake, 500);
}

// ไปหน้าที่ 3 (หน้าการ์ดทอง)
function goToPage3() {
    document.getElementById('page2').classList.remove('active');
    document.getElementById('page3').classList.add('active');
}

// โหลดดาวและหัวใจตอนเปิดเว็บ
window.onload = () => { createStars(); createHearts(); };