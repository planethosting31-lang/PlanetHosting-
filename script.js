// Snowflakes
function createSnowflake() {
    const snow = document.createElement('div');
    snow.classList.add('snowflake');
    snow.innerHTML = ['❄️','✨','💜','⭐','✧'][Math.floor(Math.random()*5)];
    snow.style.left = Math.random() * 100 + '%';
    snow.style.fontSize = Math.random() * 22 + 8 + 'px';
    snow.style.animationDuration = Math.random() * 5 + 3 + 's';
    snow.style.opacity = Math.random() * 0.7 + 0.3;
    document.querySelector('.snowflakes').appendChild(snow);
    setTimeout(() => snow.remove(), 8000);
}
setInterval(createSnowflake, 200);

// Particles Background
const canvas = document.getElementById('particlesCanvas');
const ctx = canvas.getContext('2d');
let w = window.innerWidth, h = window.innerHeight;
let particles = [];

function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
}

class Part {
    constructor() {
        this.x = Math.random() * w;
        this.y = Math.random() * h;
        this.size = Math.random() * 3 + 0.8;
        this.speedX = (Math.random() - 0.5) * 0.3;
        this.speedY = (Math.random() - 0.5) * 0.2 + 0.15;
        this.color = `rgba(168,85,247,${Math.random()*0.5+0.3})`;
    }
    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        if (this.y > h) this.y = 0;
        if (this.x > w) this.x = 0;
        if (this.x < 0) this.x = w;
    }
    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI*2);
        ctx.fillStyle = this.color;
        ctx.fill();
    }
}

function initParticles(n=120) {
    particles = [];
    for(let i=0;i<n;i++) particles.push(new Part());
}

function animate() {
    ctx.clearRect(0,0,w,h);
    particles.forEach(p => { p.update(); p.draw(); });
    requestAnimationFrame(animate);
}

window.addEventListener('resize', () => { resize(); initParticles(120); });
resize();
initParticles(120);
animate();

// ========== PRICE DATA ==========
const plansData = {
    vps: `
        <h2>🖥️ VPS SERVERS</h2>
        <div class="plan-item"><h3>Starter Plan</h3><p>💾 4GB RAM | 🧠 1 Core | 💽 50GB Disk</p><div class="price-tag">35 TND (D17) / 45 TND (O)</div><button class="order-now-btn" data-plan="VPS Starter - 35 TND">Order Now →</button></div>
        <div class="plan-item"><h3>Basic Plan</h3><p>💾 8GB RAM | 🧠 2 Cores | 💽 100GB Disk</p><div class="price-tag">70 TND (D17) / 90 TND (O)</div><button class="order-now-btn" data-plan="VPS Basic - 70 TND">Order Now →</button></div>
        <div class="plan-item"><h3>VPS Pro</h3><p>💾 16GB RAM | 🧠 4 Cores | 💽 150GB NVMe</p><div class="price-tag">140 TND (D17) / 180 TND (O)</div><button class="order-now-btn" data-plan="VPS Pro - 140 TND">Order Now →</button></div>
    `,
    rdp: `
        <h2>💻 RDP SERVERS (FiveM)</h2>
        <div class="plan-item"><h3>FiveM-Dev</h3><p>2 vCore | 4GB RAM | 40GB SSD | 32 Players</p><div class="price-tag">5$ / 20 TND / 25 O</div><button class="order-now-btn" data-plan="FiveM-Dev - 5$">Order Now →</button></div>
        <div class="plan-item"><h3>FiveM-32</h3><p>3 vCore | 6GB RAM | 60GB SSD | 32 Players</p><div class="price-tag">7$ / 30 TND / 35 O</div><button class="order-now-btn" data-plan="FiveM-32 - 7$">Order Now →</button></div>
        <div class="plan-item"><h3>FiveM-48</h3><p>4 vCore | 8GB RAM | 70GB SSD | 48 Players</p><div class="price-tag">9$ / 40 TND / 45 O</div><button class="order-now-btn" data-plan="FiveM-48 - 9$">Order Now →</button></div>
        <div class="plan-item"><h3>FiveM-64</h3><p>6 vCore | 16GB RAM | 80GB SSD | Unlimited Players</p><div class="price-tag">14$ / 54 TND / 70 O</div><button class="order-now-btn" data-plan="FiveM-64 - 14$">Order Now →</button></div>
        <div class="plan-item"><h3>FiveM-128</h3><p>8 vCore | 18GB RAM | 100GB SSD | Unlimited Players</p><div class="price-tag">19$ / 74 TND / 95 O</div><button class="order-now-btn" data-plan="FiveM-128 - 19$">Order Now →</button></div>
    `,
    mta: `
        <h2>🚗 MTA SERVERS</h2>
        <div class="plan-item"><h3>Plan 1</h3><p>2GB RAM | 1 Core | 10GB NVMe | 150 Players</p><div class="price-tag">3 TND / 4 O</div><button class="order-now-btn" data-plan="MTA Plan 1 - 3 TND">Order Now →</button></div>
        <div class="plan-item"><h3>Plan 2</h3><p>4GB RAM | 2 Cores | 20GB NVMe | 200 Players</p><div class="price-tag">5 TND / 7 O</div><button class="order-now-btn" data-plan="MTA Plan 2 - 5 TND">Order Now →</button></div>
        <div class="plan-item"><h3>Plan 3</h3><p>8GB RAM | 3 Cores | 25GB NVMe | 500 Players</p><div class="price-tag">7 TND / 9 O</div><button class="order-now-btn" data-plan="MTA Plan 3 - 7 TND">Order Now →</button></div>
        <div class="plan-item"><h3>Plan 4</h3><p>12GB RAM | 4 Cores | 30GB NVMe | 750 Players</p><div class="price-tag">9 TND / 13 O</div><button class="order-now-btn" data-plan="MTA Plan 4 - 9 TND">Order Now →</button></div>
        <p><strong>Stock 🟢 | Available until 09/05/26</strong></p>
    `,
    samp: `
        <h2>🏎️ SA-MP SERVERS</h2>
        <div class="plan-item"><h3>Plan 1</h3><p>2GB RAM | 1 Core | 4GB NVMe | 150 Players</p><div class="price-tag">3 TND / 4 O</div><button class="order-now-btn" data-plan="SA-MP Plan 1 - 3 TND">Order Now →</button></div>
        <div class="plan-item"><h3>Plan 2</h3><p>4GB RAM | 2 Cores | 8GB NVMe | 200 Players</p><div class="price-tag">5 TND / 7 O</div><button class="order-now-btn" data-plan="SA-MP Plan 2 - 5 TND">Order Now →</button></div>
        <div class="plan-item"><h3>Plan 3</h3><p>8GB RAM | 3 Cores | 12GB NVMe | 500 Players</p><div class="price-tag">7 TND / 9 O</div><button class="order-now-btn" data-plan="SA-MP Plan 3 - 7 TND">Order Now →</button></div>
        <div class="plan-item"><h3>Plan 4</h3><p>12GB RAM | 4 Cores | 16GB NVMe | 750 Players</p><div class="price-tag">9 TND / 13 O</div><button class="order-now-btn" data-plan="SA-MP Plan 4 - 9 TND">Order Now →</button></div>
        <p><strong>Stock 📈 | Available until 09/05/26</strong></p>
    `
};

// Modal Logic
const priceModal = document.getElementById('priceModal');
const purchaseModal = document.getElementById('purchaseModal');
const modalBody = document.getElementById('modalBody');
const closeBtn = document.querySelector('.close');
const closePurchase = document.querySelector('.close-purchase');

// Open price modal
document.querySelectorAll('.menu-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const section = btn.getAttribute('data-section');
        modalBody.innerHTML = plansData[section];
        priceModal.style.display = 'block';
        
        // Add event listeners to all order buttons inside the modal
        document.querySelectorAll('.order-now-btn').forEach(orderBtn => {
            orderBtn.addEventListener('click', (e) => {
                const planName = orderBtn.getAttribute('data-plan');
                priceModal.style.display = 'none';
                purchaseModal.style.display = 'block';
                // Optional: set plan name in form
                console.log(`Ordering: ${planName}`);
            });
        });
    });
});

// Close modals
closeBtn.onclick = () => { priceModal.style.display = 'none'; };
closePurchase.onclick = () => { purchaseModal.style.display = 'none'; };
window.onclick = (e) => {
    if (e.target === priceModal) priceModal.style.display = 'none';
    if (e.target === purchaseModal) purchaseModal.style.display = 'none';
};

// Handle order form submission
document.getElementById('orderForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('✅ Order submitted! We will contact you on Discord within 24h.');
    purchaseModal.style.display = 'none';
    e.target.reset();
});

console.log('%c🔥 PlanetHosting Ultimate | Ceo BOUCHKARA & F4lc0n 🔥', 'color:#c084fc;font-size:14px');