/*! Máquina de Reels v1.1 © 2026 Igor Henrique · @igao.ia — exemplo do estilo Pixel Art Animado (/pixelart). Licença pessoal e intransferível. */
// Cena do kit (estilos/ANIMACAO.md): objeto { init(raiz, ctx), seek(t) } — t = segundos desde o começo da cena, tudo determinístico.
// Usar na Máquina (.trabalho/cenas.js):  window.CENA = { filme(ctx) { KIT.cena(MINHA_CENA, ctx); } };
// Ajudantes do kit: cl, lerp, p(t,a,d), E.o/o5/io/i/s/back/el, rnd(semente), add(pai,html), sv(pai,tag,attrs), pathPts(d,passo), cue(t,som,vol), fr(t).
// PIXEL ART ANIMADO — "Todo dia, às 6h, ela abria o café. O primeiro cliente chegou. E a fila virou a esquina."
window.EXEMPLO = (() => {
  const LW = 180, LH = 320, WW = 380; // tela lógica 180x320 (x6) e mundo 380 de largura
  let cv, c, wc, w, tc, tx, caps = [];
  const BAY = [[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]];
  const hex = h => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
  const mix = (a, b, u) => { const A = hex(a), B = hex(b); return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * u)).join(',')})`; };
  const R = (x, y, ww, hh, col) => { w.fillStyle = col; w.fillRect(x | 0, y | 0, ww | 0, hh | 0); };
  const sprite = (rows, pal, x, y, flip = false) => { rows.forEach((r, j) => { for (let i = 0; i < r.length; i++) { const ch = r[flip ? r.length - 1 - i : i]; if (ch !== '.' && pal[ch]) R(x + i, y + j, 1, 1, pal[ch]); } }); };
  // gente (9x20): H cabelo, S pele, s sombra pele, E olho, J jaqueta, j sombra, P calça, B sapato, A avental, a sombra avental
  const HEADS = { coque: ['...HHH...', '..HHHHH..', '.HHHHHHH.', '.HSSSSSH.', '.HSESESH.', '..SSSSS..', '...sss...'], curto: ['.........', '..HHHHH..', '.HHHHHHH.', '.HSSSSSH.', '..SESES..', '..SSSSS..', '...sss...'], bone: ['.........', '..JJJJJ..', '.JJJJJJJJ', '..SSSSS..', '..SESES..', '..SSSSS..', '...sss...'] };
  const BODY = ['..JJJJJ..', '.JJJJJJJ.', '.JjJJJjJ.', 'SjJJJJJjS', 'S.JJJJJ.S', '..JJJJJ..', '..PPPPP..'];
  const LEGS = [['..PP.PP..', '..PP.PP..', '..PP.PP..', '..BB.BB..'], ['..PP..PP.', '.PP...PP.', '.PP....P.', '.BB....BB'], ['..PP.PP..', '..PP.PP..', '..PP.PP..', '..BB.BB..'], ['.PP..PP..', '.PP...PP.', 'PP....PP.', 'BB....BB.']];
  const person = (x, y, pal, head, frame, flip) => { sprite(HEADS[head], pal, x, y, flip); sprite(BODY, pal, x, y + 7, flip); sprite(LEGS[frame % 4], pal, x, y + 14, flip); R(x + 1, y + 18, 7, 1, 'rgba(0,0,0,.35)'); };
  const PALS = [{ H: '#3a2418', S: '#f0c08f', s: '#c98f62', E: '#1a1a1a', J: '#c2412f', j: '#8f2c22', P: '#2b3150', B: '#1c1c22' }, { H: '#e6c14d', S: '#f5d1a8', s: '#d3a376', E: '#1a1a1a', J: '#2e6fb4', j: '#204f86', P: '#3a3a42', B: '#141418' }, { H: '#1b1b1f', S: '#8d5a3b', s: '#6c4229', E: '#0f0f0f', J: '#e0a83a', j: '#ab7c22', P: '#33405e', B: '#1c1c22' }, { H: '#5a3a26', S: '#e8b48a', s: '#c2895f', E: '#1a1a1a', J: '#3f8f6b', j: '#2c6a4e', P: '#1f2433', B: '#141418' }, { H: '#2a1d16', S: '#f2c7a0', s: '#cd9a72', E: '#1a1a1a', J: '#8a8f99', j: '#62666e', P: '#5b3a2a', B: '#141418' }, { H: '#c25b2e', S: '#f5cfaa', s: '#d6a57c', E: '#1a1a1a', J: '#1f2a44', j: '#141c30', P: '#6b4a3a', B: '#141418' }, { H: '#101014', S: '#b77852', s: '#8f5a39', E: '#0f0f0f', J: '#d8d2c4', j: '#aaa395', P: '#2b3150', B: '#1c1c22' }];
  const BAR = { H: '#2a1a12', S: '#f0c08f', s: '#c98f62', E: '#1a1a1a', J: '#f3efe6', j: '#c9c2b2', P: '#2e5a46', B: '#1c1c22' };
  // fonte 3x5 pras placas
  const F3 = { A: ['.#.', '#.#', '###', '#.#', '#.#'], B: ['##.', '#.#', '##.', '#.#', '##.'], C: ['.##', '#..', '#..', '#..', '.##'], E: ['###', '#..', '##.', '#..', '###'], F: ['###', '#..', '##.', '#..', '#..'], R: ['##.', '#.#', '##.', '#.#', '#.#'], T: ['###', '.#.', '.#.', '.#.', '.#.'], O: ['.#.', '#.#', '#.#', '#.#', '.#.'], 'É': ['.#.', '###', '#..', '##.', '###'] };
  const txt3 = (s, x, y, col) => { [...s].forEach((ch, k) => { const g = F3[ch]; if (g) g.forEach((r, j) => [...r].forEach((q, i) => { if (q === '#') R(x + k * 4 + i, y + j, 1, 1, col); })); }); };
  function world(t) {
    w.clearRect(0, 0, WW, LH);
    // céu do amanhecer em faixas com pontilhado ordenado
    const day = E.s(p(t, 0, 9)), top = mix('#0f1d36', '#2f6a93', day), mid = mix('#23476a', '#6fb0cf', day), low = mix('#d9814c', '#f3d79a', day), hor = mix('#f2b45e', '#fbeac2', day);
    const bands = [[0, top], [40, mid], [74, low], [96, hor]];
    for (let y = 0; y < 120; y++) { let k = 0; while (k < bands.length - 1 && y >= bands[k + 1][0]) k++; const a = bands[k], b = bands[Math.min(k + 1, bands.length - 1)], span = (b[0] - a[0]) || 1, u = cl((y - a[0]) / span); for (let x = 0; x < WW; x++) R(x, y, 1, 1, (u * 16 > BAY[y % 4][x % 4] + .5) ? b[1] : a[1]); }
    // sol subindo atrás dos prédios
    const sy = 92 - 48 * E.s(p(t, 0, 10)); for (let yy = -9; yy <= 9; yy++) for (let xx = -9; xx <= 9; xx++) { const d = xx * xx + yy * yy; if (d <= 81) R(300 + xx, sy + yy, 1, 1, d > 56 ? '#f7c35a' : '#ffe79a'); }
    // estrelas somem
    for (let i = 0; i < 26; i++) if (rnd(i) > day * 1.3) R(rnd(i * 3.3) * WW, rnd(i * 5.1) * 50, 1, 1, '#f2f0d8');
    // prédios ao fundo (silhuetas) com janelas apagando
    const fb = mix('#1a2638', '#4d6b82', day * .8); [[0, 70, 40], [36, 56, 30], [64, 78, 34], [206, 60, 36], [240, 82, 28], [266, 66, 44], [308, 74, 30], [336, 52, 44]].forEach(([x, y, ww], i) => { R(x, y, ww, 120 - y, fb); for (let yy = y + 4; yy < 116; yy += 6) for (let xx = x + 3; xx < x + ww - 3; xx += 5) if (rnd(i * 31 + xx * 7 + yy) > .55 && rnd(i + xx + yy * 3) > day) R(xx, yy, 2, 3, '#f6cf6b'); });
    R(0, 84, 8, 112, '#2a4f5b'); for (let yy = 88; yy < 196; yy += 5) R(0, yy, 8, 1, '#24454f'); R(7, 84, 1, 112, '#5d8b99');
    // vizinhos: prédio azul à esquerda (floricultura), prédio creme à direita, esquina em x 0..8
    R(8, 84, 142, 112, '#3f6f7d'); for (let yy = 86; yy < 196; yy += 3) R(8, yy, 142, 1, '#3a6673'); R(6, 82, 146, 3, '#2b4d57');
    [[18, 92], [52, 92], [86, 92], [120, 92]].forEach(([x, y]) => { R(x - 1, y - 1, 20, 22, '#22404a'); R(x, y, 18, 20, mix('#f2c766', '#7fb3c6', day)); R(x + 8, y, 2, 20, '#22404a'); R(x, y + 9, 18, 2, '#22404a'); });
    for (let i = 0; i < 34; i++) R(12 + i * 4, 128, 4, 9, i % 2 ? '#e9f1e6' : '#2f7d4f'); for (let i = 0; i < 34; i++) R(13 + i * 4, 137, 2, 2, i % 2 ? '#e9f1e6' : '#2f7d4f');
    R(16, 142, 92, 52, '#22404a'); R(18, 144, 88, 48, mix('#1d3440', '#d8eef0', day * .7)); for (let i = 0; i < 8; i++) { const fx = 22 + i * 11; R(fx, 178, 7, 12, '#7a4a2c'); R(fx - 1, 172, 9, 7, ['#e8546a', '#f2c84b', '#f08bb0', '#ffffff'][i % 4]); R(fx + 2, 170, 3, 3, '#3f8f4a'); }
    R(114, 144, 26, 50, '#22404a'); R(116, 146, 22, 48, '#5a3a28'); R(134, 168, 2, 5, '#e3b24f');
    R(330, 84, 50, 112, '#d8c6a4'); for (let yy = 88; yy < 196; yy += 6) R(330, yy, 50, 1, '#c8b593'); [[338, 94], [362, 94], [338, 140], [362, 140]].forEach(([x, y]) => { R(x, y, 14, 30, '#3a3a44'); R(x + 1, y + 1, 12, 28, mix('#22323f', '#8fbfd2', day)); });
    // café (fachada de tijolo) x 152..328
    const X0 = 152; R(X0, 84, 176, 112, '#7d3326'); for (let yy = 86; yy < 196; yy += 4) for (let xx = X0 + ((yy / 4) % 2 ? 0 : 3); xx < X0 + 176; xx += 7) { R(xx, yy, 6, 3, rnd(xx * yy) > .5 ? '#93402f' : '#8a3a2c'); }
    R(X0, 84, 176, 3, '#5c241b'); R(X0 - 2, 81, 180, 4, '#3e2a24');
    [[170, 92], [214, 92], [258, 92], [302, 92]].forEach(([x, y]) => { R(x - 1, y - 1, 22, 20, '#3d2a22'); R(x, y, 20, 18, mix('#1e3f52', '#6aa3bd', day)); R(x + 9, y, 2, 18, '#3d2a22'); R(x - 2, y + 18, 24, 3, '#c9c0ad'); R(x + 1, y + 14, 18, 4, '#7a4a2c'); for (let i = 0; i < 9; i++) R(x + 2 + i * 2, y + 11 + (i % 2), 2, 3, i % 3 ? '#3f8f4a' : '#5fb25f'); });
    R(208, 116, 64, 9, '#1f2f2a'); R(209, 117, 62, 7, '#2c4a3f'); txt3('CAFÉ', 226, 118, '#f6d67b');
    for (let i = 0; i < 44; i++) { R(X0 + 2 + i * 4, 127, 4, 11, i % 2 ? '#f1e3c4' : '#c4453b'); R(X0 + 2 + i * 4, 136, 4, 2, i % 2 ? '#cdbf9f' : '#93322a'); } for (let i = 0; i < 44; i++) R(X0 + 3 + i * 4, 138, 2, 2, i % 2 ? '#f1e3c4' : '#c4453b');
    const lit = p(t, 1.45, .25) * (Math.floor(t * 20) % 3 || t > 1.9 ? 1 : .4), glass = mix('#1d3440', '#ffcf73', lit * .85);
    R(160, 142, 120, 54, '#3a241b'); R(163, 145, 114, 49, glass);
    R(163, 174, 114, 20, mix('#2a1a12', '#7a4a2c', lit)); R(163, 172, 114, 3, mix('#3a2a20', '#a87048', lit));
    R(240, 156, 16, 16, mix('#222', '#b9b9c0', lit)); R(242, 158, 12, 6, mix('#111', '#e2e2e8', lit)); R(246, 166, 4, 3, '#2a2a2a');
    for (let i = 0; i < 4; i++) R(175 + i * 9, 168, 5, 4, mix('#333', '#f4efe6', lit));
    if (lit > .5) { const bf = (fr(t) >> 3) % 2; person(208, 152, BAR, 'coque', 0, false); R(210, 159, 5, 7, '#2e5a46'); R(206 + (bf ? 0 : 1), 161 - bf, 2, 2, BAR.S); for (let k = 0; k < 3; k++) { const ph = (t * 1.6 + k / 3) % 1; R(178 + k * 9 + Math.round(Math.sin(ph * 6)), 164 - Math.round(ph * 10), 1, 2, `rgba(255,255,255,${(.8 * (1 - ph)).toFixed(2)})`); } }
    const sh = Math.round(49 * E.io(p(t, .55, .95)) / 2) * 2; if (sh < 49) { R(163, 145, 114, 49 - sh, '#7c818a'); for (let yy = 145; yy < 194 - sh; yy += 3) R(163, yy, 114, 1, '#5d6169'); R(163, 193 - sh, 114, 2, '#4b4f56'); }
    R(158, 141, 124, 3, '#2a1a12');
    const door = t > 5.05 && t < 5.75; R(286, 144, 30, 52, '#2a1a12'); R(288, 146, 26, 50, door ? '#ffcf73' : mix('#4a2e20', '#5e3a28', day)); if (!door) { R(290, 150, 22, 18, mix('#1d3440', '#ffcf73', lit * .6)); R(309, 172, 2, 6, '#e3b24f'); }
    if (lit > .3) { const on = t > 2.1 || Math.floor(t * 12) % 2; R(166, 148, 30, 9, '#1a1a1a'); if (on) txt3('ABERTO', 168, 150, '#ffd75e'); }
    // calçada, meio-fio, rua, calçada de cá (primeiro plano)
    R(0, 196, WW, 18, '#6d6f78'); for (let x = 0; x < WW; x += 12) R(x, 196, 1, 18, '#5d5f68'); R(0, 205, WW, 1, '#5d5f68'); R(0, 214, WW, 3, '#9a9ca3'); R(0, 217, WW, 64, '#2a2c33'); for (let x = 4; x < WW; x += 24) R(x, 252, 12, 2, '#d8c97a');
    for (let i = 0; i < 7; i++) R(2 + i * 7, 220, 4, 58, '#d9d9df');
    R(0, 281, WW, 3, '#9a9ca3'); R(0, 284, WW, 36, '#5f616a'); for (let x = 0; x < WW; x += 12) R(x, 284, 1, 36, '#53555d');
    // carro estacionado (primeiro plano) e hidrante
    const car = (x, y, b, b2) => { R(x + 6, y, 26, 8, b2); R(x + 8, y + 1, 10, 6, '#9fd0e6'); R(x + 20, y + 1, 10, 6, '#8cc2da'); R(x, y + 7, 40, 10, b); R(x, y + 9, 40, 2, b2); R(x + 37, y + 9, 3, 3, '#ffe59a'); R(x, y + 9, 2, 3, '#d64535'); R(x + 5, y + 15, 8, 6, '#141418'); R(x + 27, y + 15, 8, 6, '#141418'); R(x + 7, y + 17, 4, 2, '#7a7d86'); R(x + 29, y + 17, 4, 2, '#7a7d86'); };
    car(66, 262, '#2f6fb4', '#235690'); car(232, 262, '#d9a43a', '#b07f22');
    R(186, 278, 6, 9, '#c4453b'); R(185, 280, 8, 2, '#93322a'); R(187, 276, 4, 2, '#c4453b');
    // poste
    R(146, 128, 3, 68, '#2c3038'); R(142, 124, 11, 4, '#2c3038'); if (day < .6) { R(143, 128, 9, 2, '#ffe59a'); for (let yy = 130; yy < 196; yy++) { const ww = Math.round((yy - 130) * .35); w.fillStyle = `rgba(255,229,154,${(.12 * (1 - day / .6)).toFixed(3)})`; w.fillRect(147 - ww, yy, ww * 2, 1); } }
    for (let k = 0; k < 3; k++) { const bx = Math.round((t * 22 + k * 30) % (WW + 40)) - 20, by = 30 + k * 7 + Math.round(Math.sin(t * 3 + k) * 2), f = (fr(t) >> 2) % 2; R(bx, by, 1, 1, '#1d2a3a'); R(bx + 1, by + (f ? -1 : 1), 1, 1, '#1d2a3a'); R(bx - 1, by + (f ? -1 : 1), 1, 1, '#1d2a3a'); }
    // primeiro cliente chega, entra
    if (t > 3.2 && t < 5.7) { const u = p(t, 3.3, 1.7), x = Math.round(lerp(120, 290, u)), f = u < 1 ? (fr(t) >> 2) : 0; person(x, 177, PALS[0], 'curto', f, false); }
    if (t > 5.05 && t < 5.9) { const u = p(t, 5.05, .5); for (let k = 0; k < 4; k++) { const a = k * 1.57 + .3, r = 3 + 6 * u; R(312 + Math.round(Math.cos(a) * r), 166 + Math.round(Math.sin(a) * r), 1, 1, '#fff2a8'); } }
    // a fila (dobra a esquina)
    const Q = [[268, 177, 1, 'bone'], [254, 177, 2, 'curto'], [240, 177, 3, 'coque'], [226, 177, 4, 'curto'], [212, 177, 5, 'coque'], [198, 177, 6, 'curto'], [184, 177, 1, 'bone'], [170, 177, 2, 'coque'], [152, 177, 3, 'curto'], [134, 177, 5, 'bone'], [118, 177, 4, 'coque'], [102, 177, 6, 'curto'], [86, 177, 0, 'coque'], [70, 177, 2, 'curto'], [54, 177, 3, 'bone'], [38, 177, 5, 'coque'], [22, 177, 6, 'curto'], [10, 183, 1, 'coque'], [6, 196, 4, 'curto']];
    Q.forEach(([x, y, pi, hd], k) => { const tin = 6.6 + k * .14; if (t < tin) return; const u = E.o(p(t, tin, .45)), xx = Math.round(x - 30 * (1 - u)), bob = (fr(t) + k * 5) % 40 < 4 ? 1 : 0; person(xx, y - bob, PALS[pi], hd, u < 1 ? (fr(t) >> 2) : 0, false); if (k % 4 === 1) R(xx + 6, y + 9, 2, 3, '#9fe3ff'); });
  }
  function caption(t) {
    if (window.KIT) return;   // na Máquina a legenda é a do motor
    tx.clearRect(0, 0, LW, LH); const cp = caps.find(c => t >= c.a && t < c.b); if (!cp) return;
    const n = Math.min(cp.s.length, Math.ceil((t - cp.a) * 40)); tx.font = '8px Silkscreen'; tx.textBaseline = 'top';
    const s = cp.s.slice(0, n), wd = Math.round(tx.measureText(cp.s).width), x = Math.round((LW - wd) / 2), y = 222;
    tx.fillStyle = '#121218'; tx.fillRect(x - 6, y - 4, wd + 12, 15); tx.fillStyle = '#f6f4ec'; tx.fillRect(x - 6, y - 4, wd + 12, 1); tx.fillRect(x - 6, y + 10, wd + 12, 1); tx.fillRect(x - 6, y - 4, 1, 15); tx.fillRect(x + wd + 5, y - 4, 1, 15);
    
    let cx = x; [...s].forEach((ch, i) => { tx.fillStyle = cp.hi && i >= cp.hi[0] && i < cp.hi[1] ? '#ffd75e' : '#f6f4ec'; tx.fillText(ch, cx, y); cx += tx.measureText(ch).width; });
    const id = tx.getImageData(0, 0, LW, LH), d = id.data; for (let i = 3; i < d.length; i += 4) d[i] = d[i] > 110 ? 255 : 0; tx.putImageData(id, 0, 0);
  }
  return {
    init(root) {
      add(root, '<div class="abs" style="inset:0;background:#000"></div>');
      cv = add(root, `<canvas width="${LW}" height="${LH}" style="position:absolute;left:0;top:0;width:1080px;height:1920px;image-rendering:pixelated"></canvas>`); c = cv.getContext('2d'); c.imageSmoothingEnabled = false;
      wc = document.createElement('canvas'); wc.width = WW; wc.height = LH; w = wc.getContext('2d');
      tc = document.createElement('canvas'); tc.width = LW; tc.height = LH; tx = tc.getContext('2d');
      caps = [{ a: .15, b: 1.7, s: 'TODO DIA, ÀS 6H,' }, { a: 1.7, b: 3.3, s: 'ELA ABRIA O CAFÉ.', hi: [12, 16] }, { a: 3.35, b: 4.75, s: 'O PRIMEIRO' }, { a: 4.75, b: 6.55, s: 'CLIENTE CHEGOU.', hi: [0, 7] }, { a: 6.6, b: 8.0, s: 'E A FILA' }, { a: 8.0, b: 10.4, s: 'VIROU A ESQUINA.', hi: [8, 15] }];
      [[.6, 'rewind', .3], [1.5, 'blip', .3], [1.6, 'notif', .2], [2.1, 'blip', .25], [3.4, 'tick', .2], [3.8, 'tick', .2], [4.2, 'tick', .2], [4.6, 'tick', .2], [5.08, 'ding', .35], [5.8, 'coin', .3], [6.65, 'blip', .25], [7.1, 'blip', .2], [7.6, 'blip', .2], [8.1, 'whoosh', .25], [9.2, 'coin', .3], [9.5, 'coin', .25]].forEach(([t, n, v]) => cue(t, n, v));
      return true;
    },
    seek(t) {
      world(t);
      // câmera: café no centro; no fim anda (em passos inteiros) pra mostrar a fila virando a esquina
      const camx = Math.round(lerp(150, 0, E.io(p(t, 7.0, 2.6))) / 2) * 2, jit = t > 5.05 && t < 5.2 ? 1 : 0;
      c.fillStyle = '#000'; c.fillRect(0, 0, LW, LH); c.drawImage(wc, camx, 0, LW, LH, jit, 0, LW, LH);
      caption(t); c.drawImage(tc, 0, 0);
    }
  };
})();
