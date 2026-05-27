document.addEventListener('DOMContentLoaded', function() {
  // Configuración inicial
  const LOVE_START = new Date('2008-04-24T01:03:45');
  const MESSAGES = [
    "Gracias por cada abrazo\nque me hizo sentir en casa.",
    "Eres la mejor mamá del mundo,\nespero estés en mi vida siempre.",
    "Eres mi lugar seguro,\nmi fuerza y mi alegría.",
    "Hoy y siempre,\ngracias por existir, mamá. ❤️"
  ];

  // BOKEH - Fondo de corazones flotantes
  const bokeh = document.getElementById('bokehLayer');
  const bH = ['❤','💗','💖','💕','🌸','💓'];
  for(let i = 0; i < 36; i++) {
    const el = document.createElement('div');
    el.className = 'bokeh-heart';
    el.textContent = bH[i % bH.length];
    el.style.cssText = `left:${Math.random() * 100}vw;top:${Math.random() * 100}vh;font-size:${0.9 + Math.random() * 2}rem;animation-duration:${9 + Math.random() * 14}s;animation-delay:${Math.random() * 12}s;`;
    bokeh.appendChild(el);
  }

  // ÁRBOL DE CORAZONES (FORMA DE GRAN CORAZÓN)
  const COLORS = ['#c0392b','#e74c3c','#e8547a','#f06292','#f48fb1','#c084b8','#ad1457','#d81b60','#f8bbd0','#d4a0c8'];
  const tc = document.getElementById('treeContainer');

  function generateHeartPoints(count) {
    const points = [];
    const centerX = 130;
    const centerY = 130;
    const scale = 5.8;

    for (let i = 0; i < count; i++) {
      const t = Math.random() * 2 * Math.PI;
      const r = Math.sqrt(Math.random());
      const xRaw = 16 * Math.pow(Math.sin(t), 3);
      const yRaw = 13 * Math.cos(t) - 5 * Math.cos(2*t) - 2 * Math.cos(3*t) - Math.cos(4*t);
      let x = centerX + scale * xRaw * r;
      let y = centerY - scale * yRaw * r;
      x += (Math.random() - 0.5) * 4;
      y += (Math.random() - 0.5) * 4;
      if (y > 255) continue;
      points.push([x, y]);
    }
    return points;
  }

  const candidates = generateHeartPoints(550);
  const placed = [];
  const MIN_DIST = 7;
  candidates.forEach(([x, y]) => {
    const tooClose = placed.some(([px, py]) => Math.hypot(x - px, y - py) < MIN_DIST);
    if(!tooClose) placed.push([x, y]);
  });

  placed.forEach(([x, y], i) => {
    const sizeVariation = 0.55 + Math.random() * 0.65;
    const el = document.createElement('div');
    el.className = 'leaf-heart';
    el.textContent = '❤';
    el.style.cssText = `
      color:${COLORS[i % COLORS.length]};
      left:${x}px; top:${y}px;
      font-size:${sizeVariation.toFixed(2)}rem;
      animation-duration:${2 + Math.random() * 3}s;
      animation-delay:${Math.random() * 4}s;
      opacity:0;
    `;
    tc.appendChild(el);
    setTimeout(() => { el.style.opacity = '1'; }, 300 + i * 8);
  });

  // Corazones cayendo
  function spawnFalling() {
    if (placed.length === 0) return;
    const src = placed[Math.floor(Math.random() * placed.length)];
    const el = document.createElement('div');
    el.className = 'falling-heart';
    el.textContent = '❤';
    const dur = 2.5 + Math.random() * 3.5;
    el.style.cssText = `
      color:${COLORS[Math.floor(Math.random() * COLORS.length)]};
      left:${src[0]}px; top:${src[1]}px;
      font-size:${0.35 + Math.random() * 0.45}rem;
      animation-duration:${dur}s;
    `;
    tc.appendChild(el);
    setTimeout(() => el.remove(), dur * 1000 + 200);
  }
  setInterval(spawnFalling, 500);

  // TYPEWRITER
  const typeDiv = document.getElementById('typewriter');
  let msgIdx = 0, charIdx = 0, typing = true;
  function renderText(t) {
    return t.split('\n').map(l => `<span>${l}</span>`).join('<br>') + '<span class="cursor"></span>';
  }
  function typeLoop() {
    const cur = MESSAGES[msgIdx];
    if(typing) {
      if(charIdx <= cur.length) {
        typeDiv.innerHTML = renderText(cur.slice(0, charIdx++));
        setTimeout(typeLoop, 48);
      } else {
        setTimeout(() => { typing = false; typeLoop(); }, 2800);
      }
    } else {
      if(charIdx > 0) {
        typeDiv.innerHTML = renderText(cur.slice(0, --charIdx));
        setTimeout(typeLoop, 22);
      } else {
        msgIdx = (msgIdx + 1) % MESSAGES.length;
        typing = true;
        setTimeout(typeLoop, 420);
      }
    }
  }
  setTimeout(typeLoop, 1400);

  // COUNTER
  function pad(n) { return String(n).padStart(2, '0'); }
  function updateCounter() {
    const diff = new Date() - LOVE_START;
    const s = Math.floor(diff / 1000);
    const m = Math.floor(s / 60);
    const h = Math.floor(m / 60);
    const d = Math.floor(h / 24);
    document.getElementById('counter').innerHTML = `${d}<span class="unit">días</span>${pad(h % 24)}<span class="unit">horas</span>${pad(m % 60)}<span class="unit">minutos</span>${pad(s % 60)}<span class="unit">segundos</span>`;
  }
  updateCounter();
  setInterval(updateCounter, 1000);

  // PETALS - Pétalos flotando en el fondo
  const petals = ['🌸','🌺','🌷','💮'];
  function spawnPetal() {
    const el = document.createElement('div');
    el.className = 'petal';
    el.textContent = petals[Math.floor(Math.random() * petals.length)];
    const dur = 7 + Math.random() * 9;
    el.style.cssText = `left:${Math.random() * 100}vw;font-size:${0.75 + Math.random() * 0.9}rem;animation-duration:${dur}s;`;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), dur * 1000 + 500);
  }
  setInterval(spawnPetal, 900);
});