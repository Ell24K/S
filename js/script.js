document.addEventListener('DOMContentLoaded', () => {
  // ===== ELEMEN =====
  const loading = document.getElementById('loading');
  const app = document.getElementById('app');
  const enterBtn = document.getElementById('enterBtn');
  const loadingBar = document.getElementById('loadingBar');
  const loadingPercent = document.getElementById('loadingPercent');
  const music = document.getElementById('bgMusic');
  const musicBtn = document.getElementById('musicBtn');
  const dots = document.querySelectorAll('.nav-dot');
  const pages = document.querySelectorAll('.screen-page');
  const exploreBtn = document.getElementById('exploreBtn');
  const backBtns = [
    document.getElementById('backTo0Btn'),
    document.getElementById('backTo0Btn2'),
    document.getElementById('backTo0Btn3')
  ];
  const loveCount = document.getElementById('loveCount');

  // ===== STATE =====
  let currentPage = 0;
  let musicPlaying = false;
  let loveNumber = 1234567;

  // ===== LOADING SIMULATION =====
  let progress = 0;
  const interval = setInterval(() => {
    progress += 1;
    if (progress >= 100) {
      progress = 100;
      clearInterval(interval);
      enterBtn.disabled = false;
    }
    loadingBar.style.width = progress + '%';
    loadingPercent.textContent = progress + '%';
  }, 30);

  // ===== ENTER BUTTON =====
  enterBtn.addEventListener('click', () => {
    loading.classList.add('hidden');
    setTimeout(() => {
      loading.style.display = 'none';
      app.style.display = 'block';
      music.play().catch(() => {});
      musicPlaying = true;
      musicBtn.textContent = '🎵';
      initMagicCanvas();
    }, 800);
  });

  // ===== UPDATE LOVE COUNTER =====
  setInterval(() => {
    loveNumber += Math.floor(Math.random() * 10);
    loveCount.textContent = loveNumber.toLocaleString('id-ID');
  }, 3000);

  // ===== TANGGAL & WAKTU REALTIME =====
  function updateDateTime() {
    const now = new Date();
    const day = now.getDate();
    const month = now.toLocaleString('id-ID', { month: 'long' });
    const year = now.getFullYear();
    const timeStr = now.toLocaleTimeString('id-ID', { hour12: false });
    const hour = now.getHours();
    
    let greeting = '';
    if (hour < 12) greeting = 'morningg 🌸';
    else if (hour < 18) greeting = 'mat soree:P 🌼';
    else greeting = 'mat malamm, jangan begadang yh🌙';
    
    document.getElementById('dateNumber').textContent = day;
    document.getElementById('dateMonthYear').textContent = `${month} ${year}`;
    document.getElementById('clockTime').textContent = timeStr;
    document.getElementById('greetingText').textContent = greeting;
  }
  updateDateTime();
  setInterval(updateDateTime, 1000);

  // ===== NAVIGASI =====
  function showPage(index) {
    pages.forEach((p, i) => {
      p.classList.toggle('active', i === index);
    });
    dots.forEach((d, i) => {
      d.classList.toggle('active', i === index);
    });
    currentPage = index;
  }

  exploreBtn.addEventListener('click', () => showPage(1));
  
  backBtns.forEach(btn => {
    btn.addEventListener('click', () => showPage(0));
  });

  dots.forEach((dot, idx) => {
    dot.addEventListener('click', () => showPage(idx));
  });

  // ===== SWIPE =====
  let touchStartX = 0;
  const phoneFrame = document.querySelector('.phone-frame');
  
  phoneFrame.addEventListener('touchstart', (e) => {
    touchStartX = e.touches[0].clientX;
  }, { passive: true });

  phoneFrame.addEventListener('touchend', (e) => {
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartX - touchEndX;
    
    if (Math.abs(diff) > 50) {
      if (diff > 0 && currentPage < pages.length - 1) {
        showPage(currentPage + 1);
      } else if (diff < 0 && currentPage > 0) {
        showPage(currentPage - 1);
      }
    }
  });

  // ===== AUDIO =====
  musicBtn.addEventListener('click', () => {
    if (musicPlaying) {
      music.pause();
      musicBtn.textContent = '🚫';
    } else {
      music.play().catch(() => {});
      musicBtn.textContent = '🎵';
    }
    musicPlaying = !musicPlaying;
  });

  // ===== MAGIC CANVAS (CONFETTI) =====
  function initMagicCanvas() {
    const canvas = document.getElementById('magicCanvas');
    const ctx = canvas.getContext('2d');
    let width, height;
    
    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    }
    window.addEventListener('resize', resize);
    resize();

    const particles = [];
    for (let i = 0; i < 50; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: 5 + Math.random() * 10,
        speed: 1 + Math.random() * 2,
        color: `hsl(${Math.random() * 360}, 80%, 70%)`,
        rotation: Math.random() * 360
      });
    }

    function animate() {
      ctx.clearRect(0, 0, width, height);
      
      particles.forEach(p => {
        p.y += p.speed;
        p.rotation += 1;
        
        if (p.y > height) {
          p.y = -10;
          p.x = Math.random() * width;
        }
        
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rotation * Math.PI) / 180);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size/2, -p.size/2, p.size, p.size);
        ctx.restore();
      });
      
      requestAnimationFrame(animate);
    }
    animate();
  }

  // ===== RAINBOW CANVAS DI LOADING =====
  const rainbowCanvas = document.getElementById('rainbowCanvas');
  if (rainbowCanvas) {
    const ctx = rainbowCanvas.getContext('2d');
    let w, h;
    
    function resize() {
      w = window.innerWidth;
      h = window.innerHeight;
      rainbowCanvas.width = w;
      rainbowCanvas.height = h;
    }
    window.addEventListener('resize', resize);
    resize();

    function drawRainbow() {
      ctx.clearRect(0, 0, w, h);
      
      const gradient = ctx.createLinearGradient(0, 0, w, h);
      gradient.addColorStop(0, 'rgba(255,182,193,0.3)');
      gradient.addColorStop(0.2, 'rgba(255,218,185,0.3)');
      gradient.addColorStop(0.4, 'rgba(255,255,224,0.3)');
      gradient.addColorStop(0.6, 'rgba(200,230,255,0.3)');
      gradient.addColorStop(0.8, 'rgba(230,200,255,0.3)');
      gradient.addColorStop(1, 'rgba(255,200,220,0.3)');
      
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, w, h);
      
      requestAnimationFrame(drawRainbow);
    }
    drawRainbow();
  }

  // ===== INIT =====
  showPage(0);
});