{
  const $ = (id) => document.getElementById(id);
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Sun slider: the Grachtje scene, the hero sky and the ink follow the hour ---------- */
  const hours = [5.6, 7, 9, 12, 15, 17.5, 19, 20, 21, 23];
  // sky top, sky bottom, night ink?
  const skies = [
    ['#f2b8a8', '#f7dcc6', 0], ['#f6c7a0', '#fbe6cf', 0], ['#9fcdeb', '#e1f0f8', 0], ['#8ec5ea', '#d8ecf7', 0],
    ['#86bde6', '#e4eef0', 0], ['#f3c27f', '#fbe3bd', 0], ['#ec9a6a', '#f6c79b', 0], ['#a8648a', '#e3937d', 1],
    ['#4b3f7a', '#8a5d8e', 1], ['#0d1838', '#1c2a55', 1]
  ];
  const file = (h) => `img/day-${String(h).replace('.', '_')}.webp`;
  const clock = (h) => `${String(Math.floor(h)).padStart(2, '0')}:${String(Math.round((h % 1) * 60)).padStart(2, '0')}`;
  const hero = $('hero'), sun = $('sun'), out = $('clock'), A = $('dayA'), B = $('dayB');
  let loaded = false, want = 3;

  const preload = () => {
    if (loaded) return;
    loaded = true;
    hours.forEach((h) => { const i = new Image(); i.src = file(h); });
  };

  const paint = (i) => {
    const [t, b, night] = skies[i];
    const s = hero.style;
    s.setProperty('--sky', t);
    s.setProperty('--sky2', b);
    s.setProperty('--hink', night ? '#f4f6fb' : '#0e1a2e');
    s.setProperty('--hmute', night ? '#dcd6ee' : '#2b3d58');
    document.documentElement.style.setProperty('--sky2', b);
    out.textContent = clock(hours[i]);
  };

  const show = (i) => {
    want = i;
    paint(i);
    const src = file(hours[i]);
    const img = new Image();
    img.src = src;
    img.decode().catch(() => {}).then(() => {
      if (want !== i) return;
      if (still) { A.src = src; return; }
      B.src = src;
      B.classList.add('on');
      setTimeout(() => { if (want === i) { A.src = src; B.classList.remove('on'); } }, 460);
    });
  };

  sun.addEventListener('input', () => { preload(); show(+sun.value); });
  sun.addEventListener('pointerdown', preload, { once: true });
  paint(3);

  /* ---------- Altimeter: canal level to the Moon, then back on Earth ---------- */
  const alt = $('alt'), fill = $('altFill'), val = $('altVal'), name = $('altName');
  const stops = [
    ['grachtje', 0, 0, 'Canal level'],
    ['ship', 0, 0.25, 'Sea level'],
    ['aircraft', 11000, 0.5, 'Cruising altitude'],
    ['rocket', 400000, 0.75, 'Low Earth orbit'],
    ['moon', 384400000, 1, 'The Moon'],
    ['tools', 0, 0, 'Back on Earth']
  ].map(([id, m, g, n]) => ({ el: $(id), m, g, n, y: 0 }));

  const measure = () => {
    stops.forEach((s) => {
      const r = s.el.getBoundingClientRect();
      s.y = r.top + scrollY + Math.min(r.height * 0.3, innerHeight * 0.4);
    });
  };

  const fmt = (m) => {
    if (m < 1) return '0 m';
    if (m < 1000) return `${Math.round(m)} m`;
    return `${Math.round(m / 1000).toLocaleString('en-US')} km`;
  };
  const lg = (m) => Math.log10(m + 1);

  let ticking = false;
  const update = () => {
    ticking = false;
    const line = scrollY + innerHeight * 0.5;
    const first = stops[0], last = stops[stops.length - 1];
    const on = line > first.y - innerHeight * 0.25 && line < last.y + innerHeight * 0.6;
    alt.classList.toggle('show', on);
    if (!on) return;
    let i = 0;
    while (i < stops.length - 2 && line > stops[i + 1].y) i++;
    const a = stops[i], b = stops[i + 1];
    const t = Math.max(0, Math.min(1, (line - a.y) / (b.y - a.y)));
    const m = 10 ** (lg(a.m) + (lg(b.m) - lg(a.m)) * t) - 1;
    const g = a.g + (b.g - a.g) * t;
    fill.style.height = `${g * 100}%`;
    val.textContent = fmt(m);
    name.textContent = t < 0.5 ? a.n : b.n;
  };
  const queue = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
  addEventListener('scroll', queue, { passive: true });
  addEventListener('resize', () => { measure(); queue(); });
  addEventListener('load', () => { measure(); queue(); });
  measure();
  update();

  /* ---------- Engineering tools ---------- */
  const gh = 'https://ehcrea.github.io/';
  const tools = [
    ['Bolted Joint Calculator', 'VDI 2230 preload, torque, fatigue, slip and thread stripping, in plain words.', 'bolted-joint-calculator/', 'bolted-joint-calculator'],
    ['Precision Engineering Calculators', 'Flexures, beams, Hertz contact, buckling, motion profiles and thermal effects.', 'Engineering-Calculators/', 'precision-engineering-calculators'],
    ['Mechatronics Design Toolkit', 'Eigenmodes, PID loop shaping with C export, actuators and error budgets.', 'mechatronics-design-toolkit/', 'mechatronics-design-toolkit'],
    ['Cold Plate Calculator', 'Liquid cooling: 2D temperature map, pressure drop and pump operating point.', 'cold-plate-calculator/', 'cold-plate-calculator'],
    ['Tolerance Chain Calculator', 'Stack-ups with ISO 286 fits: worst case, RSS and Monte Carlo.', 'tolerance-chain-calculator/', 'tolerance-chain-calculator'],
    ['Vacuum Chamber Calculator', 'Gas load, conductance, pump-down time and wall strength.', 'vacuum-chamber-calculator/', 'vacuum-chamber-calculator'],
    ['O-Ring Groove Designer', 'Squeeze, gland fill, stretch and extrusion gap with AS568 and ISO 3601 sizes.', 'o-ring-groove-designer/', 'o-ring-groove-designer'],
    ['Opto-Mechanical Calculators', 'Lens mounts, windows, prisms and bonds, checked against the book examples.', 'opto-mechanical-calculators/', 'opto-mechanical-calculators'],
    ['Galvanic Corrosion Checker', 'Will two metals in contact corrode? Anode, area ratio and a colour-coded risk.', 'galvanic-corrosion-checker/', 'galvanic-corrosion-checker'],
    ['MIL-STD-810 Vibration & Shock Selector', 'Turn a product life cycle into Method 514.8 and 516.8 test levels.', 'mil-std-810-toolkit/', 'mil-std-810-vibration-shock-selector'],
    ['EMI/EMC Design Calculators', 'Emissions and limits, PCB layout, decoupling, filters and shielding.', 'emi-emc-calculators/', 'emi-emc-calculators']
  ];
  const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  $('toolGrid').innerHTML = tools.map(([n, d, url, pic]) => `
    <a class="tool" href="${gh}${url}">
      ${pic ? `<img src="img/tool-${pic}.webp" alt="Screenshot of the ${esc(n)}" width="720" height="450" loading="lazy">` : '<span class="ph" aria-hidden="true">EMC</span>'}
      <div><b>${esc(n)}</b><small>${esc(d)}</small></div>
    </a>`).join('');
  addEventListener('load', measure);

  /* ---------- Launch ---------- */
  const pad = $('pad'), count = $('count'), btn = $('launch');
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  btn.addEventListener('click', async () => {
    btn.disabled = true;
    count.classList.remove('msg');
    pad.classList.remove('go');
    if (!still) {
      for (const n of ['3', '2', '1']) { count.textContent = n; await wait(700); }
      count.textContent = '';
      void pad.offsetWidth;
      pad.classList.add('go');
      await wait(3200);
    }
    count.classList.add('msg');
    count.textContent = 'Liftoff! Now find out how it got up there.';
    btn.textContent = 'Launch again';
    btn.disabled = false;
    await wait(4000);
    if (!btn.disabled) { count.textContent = ''; pad.classList.remove('go'); }
  });
}
