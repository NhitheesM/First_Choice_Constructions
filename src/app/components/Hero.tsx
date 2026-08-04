'use client';

import { useEffect, useRef, useState, useCallback } from 'react';

/* ═══════════════════════════════════════════════════════════════════
   HERO  –  Looping 5-Building Construction Sequence
   
   Cycle (9s total):
     0.0 – 5.0s  Buildings rise one by one (same staggered schedule)
     5.0 – 8.0s  All buildings hold / beacon blinks / smoke drifts
     8.0 – 9.0s  Canvas fades out smoothly
     ──────────── resets and repeats ─────────────────────────────
   
   Center: Static, permanent engineering-focused content.
           No cycling text.
═══════════════════════════════════════════════════════════════════ */

const CYCLE = 9;   // seconds per full loop

const SCHEDULE = [
  { start: 0.4, dur: 0.85 },  // B1 Power Station
  { start: 1.0, dur: 0.90 },  // B2 Industrial Plant
  { start: 1.7, dur: 0.90 },  // B3 Data Centre
  { start: 2.3, dur: 1.00 },  // B4 Commercial Tower
  { start: 3.0, dur: 1.00 },  // B5 Transmission Tower
];

const DSW = 1400, DSH = 640;

function easeOut(t: number) { return 1 - (1 - t) * (1 - t); }

function drawWorker(
  ctx: CanvasRenderingContext2D,
  cx: number, cy: number, scale: number, flip: boolean
) {
  ctx.save();
  ctx.translate(cx, cy);
  if (flip) ctx.scale(-1, 1);
  ctx.lineCap = 'round';
  ctx.lineWidth = scale * 1.6;
  // hard hat
  ctx.fillStyle = 'rgba(255,165,0,0.88)';
  ctx.beginPath(); ctx.ellipse(0, -scale * 6, scale * 3.5, scale * 2, 0, 0, Math.PI * 2); ctx.fill();
  // head
  ctx.fillStyle = 'rgba(200,140,100,0.88)';
  ctx.beginPath(); ctx.arc(0, -scale * 3, scale * 2.2, 0, Math.PI * 2); ctx.fill();
  // body
  ctx.strokeStyle = 'rgba(30,58,138,0.85)';
  ctx.beginPath(); ctx.moveTo(0, -scale); ctx.lineTo(0, scale * 5); ctx.stroke();
  // legs
  ctx.beginPath(); ctx.moveTo(0, scale * 5); ctx.lineTo(-scale * 2.5, scale * 10); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(0, scale * 5); ctx.lineTo( scale * 2.5, scale * 10); ctx.stroke();
  // arms (working pose)
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo( scale * 4, -scale * 2); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-scale * 3,  scale);     ctx.stroke();
  ctx.restore();
}

function drawDust(ctx: CanvasRenderingContext2D, x: number, y: number, t: number) {
  for (let i = 0; i < 5; i++) {
    const angle = (i / 5) * Math.PI + Math.sin(t * 3 + i) * 0.3;
    const r = 6 + 4 * Math.sin(t * 2 + i * 1.2);
    ctx.beginPath();
    ctx.arc(x + Math.cos(angle) * 14, y + Math.sin(angle) * 8 - 5, r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(180,180,170,${0.35 + 0.1 * Math.sin(t * 4 + i)})`;
    ctx.fill();
  }
}

function drawScaffolding(
  ctx: CanvasRenderingContext2D,
  x: number, y: number, w: number, h: number, opacity: number
) {
  if (opacity <= 0) return;
  ctx.save();
  ctx.strokeStyle = `rgba(100,80,40,${opacity * 0.55})`;
  ctx.fillStyle   = `rgba(140,100,50,${opacity * 0.60})`;
  ctx.lineWidth   = 2;
  for (let col = 0; col <= Math.ceil(w / 40); col++) {
    ctx.beginPath(); ctx.moveTo(x + col * 40, y); ctx.lineTo(x + col * 40, y + h); ctx.stroke();
  }
  for (let row = 0; row <= Math.ceil(h / 35); row++) {
    const ry = y + row * 35;
    ctx.beginPath(); ctx.moveTo(x, ry); ctx.lineTo(x + w, ry); ctx.stroke();
    ctx.fillRect(x, ry - 4, w, 5);
  }
  for (let col = 0; col < Math.ceil(w / 40); col++) {
    for (let row = 0; row < Math.ceil(h / 35); row++) {
      const bx = x + col * 40, by = y + row * 35;
      ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx + 40, by + 35); ctx.stroke();
    }
  }
  ctx.restore();
}

/* ─── Main render function ─────────────────────────────────────── */
function renderFrame(
  ctx: CanvasRenderingContext2D,
  cw: number, ch: number,
  t: number,       // raw elapsed (for looping effects like blink)
  ct: number,      // cyclic time within current 9s loop
  craneX: number
) {
  ctx.clearRect(0, 0, cw, ch);

  // Global fade: fade-out in final 1s of cycle, fade-in first 0.3s
  let gAlpha = 1;
  if (ct < 0.3) gAlpha = ct / 0.3;
  else if (ct > CYCLE - 1) gAlpha = 1 - (ct - (CYCLE - 1)) / 1;
  ctx.globalAlpha = Math.max(0, Math.min(1, gAlpha));

  const sx = cw / DSW, sy = ch / DSH;
  const GY = ch;
  const X = (v: number) => v * sx;
  const Y = (v: number) => v * sy;
  const W = (v: number) => v * sx;
  const H = (v: number) => v * sy;

  const prog = (i: number) => {
    const s = SCHEDULE[i];
    return easeOut(Math.max(0, Math.min(1, (ct - s.start) / s.dur)));
  };

  /* ── Ground ── */
  const gf = Math.min(1, ct / 0.4);
  ctx.fillStyle = `rgba(100,90,70,${0.22 * gf})`;
  ctx.fillRect(0, GY - H(18), cw, H(18));
  ctx.setLineDash([14, 18]);
  ctx.strokeStyle = `rgba(60,60,60,${0.18 * gf})`; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.moveTo(0, GY - H(18)); ctx.lineTo(cw, GY - H(18)); ctx.stroke();
  ctx.setLineDash([]);

  /* ══ B1: Power Station ══ */
  {
    const p = prog(0);
    if (p > 0) {
      const bL = X(30), bR = X(255), bT = Y(165);
      const clipTop = GY - (GY - bT) * p;
      ctx.save();
      ctx.beginPath(); ctx.rect(bL - 2, clipTop, bR - bL + 4, (GY - bT) * p + 4); ctx.clip();
      ctx.fillStyle = 'rgba(30,58,138,0.72)';
      ctx.beginPath(); ctx.roundRect(X(30), Y(455), W(225), H(155), 3); ctx.fill();
      ctx.fillStyle = 'rgba(30,58,138,0.88)';
      ctx.fillRect(X(30), Y(450), W(225), H(10));
      ctx.fillStyle = 'rgba(37,68,152,0.80)';
      ctx.beginPath(); ctx.roundRect(X(60), Y(180), W(38), H(275), 4); ctx.fill();
      ctx.fillStyle = 'rgba(37,68,152,0.90)';
      ctx.beginPath(); ctx.roundRect(X(56), Y(173), W(46), H(14), 7); ctx.fill();
      ctx.fillStyle = 'rgba(37,68,152,0.78)';
      ctx.beginPath(); ctx.roundRect(X(112), Y(220), W(32), H(235), 4); ctx.fill();
      ctx.fillStyle = 'rgba(37,68,152,0.88)';
      ctx.beginPath(); ctx.roundRect(X(108), Y(213), W(40), H(12), 7); ctx.fill();
      ctx.fillStyle = 'rgba(147,197,253,0.75)';
      for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.roundRect(X(40+i*38), Y(472), W(26), H(22), 3); ctx.fill(); }
      ctx.strokeStyle = 'rgba(255,255,255,0.55)'; ctx.lineWidth = W(3.5);
      for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.arc(X(55+i*62), Y(535), W(22-i*3), 0, Math.PI*2); ctx.stroke(); }
      if (p >= 0.98) {
        const st = t % 6;
        ctx.fillStyle = `rgba(200,200,195,${0.28 + 0.1 * Math.sin(st * 2)})`;
        ctx.beginPath(); ctx.ellipse(X(79), Y(165) - 10 + Math.sin(st*1.5)*6, W(14), H(7), 0, 0, Math.PI*2); ctx.fill();
        ctx.fillStyle = `rgba(200,200,195,${0.18 + 0.07 * Math.sin(st * 2.2 + 1)})`;
        ctx.beginPath(); ctx.ellipse(X(79), Y(148) + Math.sin(st*1.2)*5, W(19), H(9), 0, 0, Math.PI*2); ctx.fill();
      }
      ctx.restore();
      const sa = Math.max(0, 1 - (p - 0.5) / 0.5);
      if (sa > 0) drawScaffolding(ctx, X(30), clipTop - H(40), W(225), H(44), sa);
      if (p > 0.02 && p < 0.99) {
        drawDust(ctx, X(143), clipTop + 4, t);
        drawWorker(ctx, X(100), clipTop - 2, sx * 6, false);
        drawWorker(ctx, X(190), clipTop - 2, sx * 6, true);
      }
    }
  }

  /* ══ B2: Industrial Plant ══ */
  {
    const p = prog(1);
    if (p > 0) {
      const bL = X(275), bR = X(575), bT = Y(300);
      const clipTop = GY - (GY - bT) * p;
      ctx.save();
      ctx.beginPath(); ctx.rect(bL - 2, clipTop, bR - bL + 4, (GY - bT) * p + 4); ctx.clip();
      ctx.fillStyle = 'rgba(146,64,14,0.65)';
      ctx.beginPath(); ctx.roundRect(X(275), Y(428), W(300), H(182), 4); ctx.fill();
      ctx.fillStyle = 'rgba(180,83,9,0.85)';
      ctx.fillRect(X(275), Y(420), W(300), H(12));
      ctx.beginPath(); ctx.moveTo(X(275), Y(430)); ctx.quadraticCurveTo(X(425), Y(310), X(575), Y(430)); ctx.closePath();
      ctx.fillStyle = 'rgba(154,72,10,0.72)'; ctx.fill();
      ctx.strokeStyle = 'rgba(200,100,20,0.85)'; ctx.lineWidth = W(4);
      ctx.beginPath(); ctx.moveTo(X(275), Y(430)); ctx.quadraticCurveTo(X(425), Y(310), X(575), Y(430)); ctx.stroke();
      ctx.strokeStyle = 'rgba(220,120,30,0.9)'; ctx.lineWidth = W(3);
      ctx.beginPath(); ctx.moveTo(X(425), Y(312)); ctx.lineTo(X(425), Y(430)); ctx.stroke();
      ctx.fillStyle = 'rgba(120,50,8,0.80)';
      ctx.beginPath(); ctx.roundRect(X(282), Y(345), W(40), H(88), 5); ctx.fill();
      ctx.beginPath(); ctx.roundRect(X(338), Y(362), W(32), H(72), 5); ctx.fill();
      ctx.fillStyle = 'rgba(180,83,9,0.88)';
      ctx.beginPath(); ctx.ellipse(X(302), Y(343), W(20), H(8), 0, 0, Math.PI*2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(X(354), Y(360), W(16), H(7), 0, 0, Math.PI*2); ctx.fill();
      ctx.fillStyle = 'rgba(120,50,8,0.80)';
      ctx.beginPath(); ctx.roundRect(X(530), Y(338), W(26), H(94), 4); ctx.fill();
      ctx.fillStyle = 'rgba(251,191,36,0.65)';
      for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.roundRect(X(295+i*46), Y(446), W(32), H(24), 3); ctx.fill(); }
      ctx.fillStyle = 'rgba(200,120,30,0.55)';
      ctx.beginPath(); ctx.roundRect(X(390), Y(484), W(72), H(126), 4); ctx.fill();
      ctx.restore();
      const sa = Math.max(0, 1 - (p - 0.5) / 0.5);
      if (sa > 0) drawScaffolding(ctx, X(275), clipTop - H(40), W(300), H(44), sa);
      if (p > 0.02 && p < 0.99) {
        drawDust(ctx, X(425), clipTop + 4, t);
        drawWorker(ctx, X(350), clipTop - 2, sx * 6, false);
        drawWorker(ctx, X(480), clipTop - 2, sx * 6, true);
        drawWorker(ctx, X(290), clipTop - 2, sx * 5.5, false);
      }
    }
  }

  /* ══ B3: Data Centre ══ */
  {
    const p = prog(2);
    if (p > 0) {
      const bL = X(610), bR = X(840), bT = Y(230);
      const clipTop = GY - (GY - bT) * p;
      ctx.save();
      ctx.beginPath(); ctx.rect(bL - 2, clipTop, bR - bL + 4, (GY - bT) * p + 4); ctx.clip();
      ctx.fillStyle = 'rgba(14,116,144,0.68)';
      ctx.beginPath(); ctx.roundRect(X(610), Y(235), W(230), H(375), 5); ctx.fill();
      ctx.fillStyle = 'rgba(8,145,178,0.90)';
      ctx.beginPath(); ctx.roundRect(X(608), Y(226), W(234), H(16), 4); ctx.fill();
      ctx.fillStyle = 'rgba(8,145,178,0.82)';
      ctx.fillRect(X(610), Y(604), W(230), H(8));
      ctx.fillStyle = 'rgba(103,232,249,0.65)';
      for (let col = 0; col < 5; col++) {
        for (let row = 0; row < 8; row++) {
          ctx.beginPath(); ctx.roundRect(X(622+col*40), Y(254+row*40), W(30), H(28), 3); ctx.fill();
          ctx.fillStyle = row % 3 === 0 ? 'rgba(52,211,153,0.9)' : 'rgba(248,113,113,0.8)';
          ctx.beginPath(); ctx.arc(X(646+col*40), Y(260+row*40), W(3), 0, Math.PI*2); ctx.fill();
          ctx.fillStyle = 'rgba(103,232,249,0.65)';
        }
      }
      ctx.fillStyle = 'rgba(8,145,178,0.50)';
      ctx.fillRect(X(607), Y(235), W(6), H(375));
      ctx.fillRect(X(837), Y(235), W(6), H(375));
      ctx.fillStyle = 'rgba(14,116,144,0.80)';
      ctx.beginPath(); ctx.roundRect(X(625), Y(218), W(55), H(20), 4); ctx.fill();
      ctx.beginPath(); ctx.roundRect(X(698), Y(218), W(55), H(20), 4); ctx.fill();
      ctx.beginPath(); ctx.roundRect(X(770), Y(218), W(46), H(20), 4); ctx.fill();
      ctx.restore();
      const sa = Math.max(0, 1 - (p - 0.5) / 0.5);
      if (sa > 0) drawScaffolding(ctx, X(610), clipTop - H(40), W(230), H(44), sa);
      if (p > 0.02 && p < 0.99) {
        drawDust(ctx, X(725), clipTop + 4, t);
        drawWorker(ctx, X(668), clipTop - 2, sx * 6, false);
        drawWorker(ctx, X(790), clipTop - 2, sx * 6, true);
      }
    }
  }

  /* ══ B4: Commercial Tower ══ */
  {
    const p = prog(3);
    if (p > 0) {
      const bL = X(880), bR = X(1030), bT = Y(40);
      const clipTop = GY - (GY - bT) * p;
      ctx.save();
      ctx.beginPath(); ctx.rect(bL - 2, clipTop, bR - bL + 12, (GY - bT) * p + 4); ctx.clip();
      ctx.fillStyle = 'rgba(91,33,182,0.68)';
      ctx.beginPath(); ctx.roundRect(X(868), Y(368), W(164), H(244), 4); ctx.fill();
      ctx.fillStyle = 'rgba(91,33,182,0.72)';
      ctx.beginPath(); ctx.roundRect(X(879), Y(200), W(142), H(175), 4); ctx.fill();
      ctx.fillStyle = 'rgba(91,33,182,0.78)';
      ctx.beginPath(); ctx.roundRect(X(894), Y(80), W(112), H(130), 4); ctx.fill();
      ctx.fillStyle = 'rgba(109,40,217,0.85)';
      ctx.beginPath(); ctx.roundRect(X(907), Y(52), W(86), H(32), 5); ctx.fill();
      ctx.fillStyle = 'rgba(139,92,246,0.90)';
      ctx.beginPath(); ctx.roundRect(X(944), Y(12), W(12), H(44)); ctx.fill();
      const blink = p >= 0.98 ? 0.5 + 0.5 * Math.sin(t * 3.5) : 0.9;
      ctx.fillStyle = `rgba(196,181,253,${blink * 0.95})`;
      ctx.beginPath(); ctx.arc(X(950), Y(10), W(8), 0, Math.PI*2); ctx.fill();
      ctx.strokeStyle = 'rgba(196,181,253,0.38)'; ctx.lineWidth = 1;
      for (let i = 0; i < 22; i++) { ctx.beginPath(); ctx.moveTo(X(894), Y(82+i*24)); ctx.lineTo(X(1006), Y(82+i*24)); ctx.stroke(); }
      ctx.fillStyle = 'rgba(196,181,253,0.55)';
      for (let col = 0; col < 3; col++)
        for (let row = 0; row < 19; row++) { ctx.beginPath(); ctx.roundRect(X(900+col*34), Y(88+row*24), W(26), H(18), 2); ctx.fill(); }
      ctx.fillStyle = 'rgba(167,139,250,0.50)';
      for (let col = 0; col < 4; col++) {
        for (let row = 0; row < 6; row++) { ctx.beginPath(); ctx.roundRect(X(884+col*32), Y(208+row*24), W(24), H(18), 2); ctx.fill(); }
        for (let row = 0; row < 8; row++) { ctx.beginPath(); ctx.roundRect(X(874+col*36), Y(376+row*24), W(28), H(18), 2); ctx.fill(); }
      }
      ctx.restore();
      const sa = Math.max(0, 1 - (p - 0.5) / 0.5);
      if (sa > 0) drawScaffolding(ctx, X(880), clipTop - H(40), W(140), H(44), sa);
      if (p > 0.02 && p < 0.99) {
        drawDust(ctx, X(950), clipTop + 4, t);
        drawWorker(ctx, X(910), clipTop - 2, sx * 6, false);
        drawWorker(ctx, X(990), clipTop - 2, sx * 6, true);
      }
    }
  }

  /* ══ B5: Transmission Tower ══ */
  {
    const p = prog(4);
    if (p > 0) {
      const bL = X(1070), bR = X(1385), bT = Y(0);
      const clipTop = GY - (GY - bT) * p;
      ctx.save();
      ctx.beginPath(); ctx.rect(bL - 2, clipTop, bR - bL + 4, (GY - bT) * p + 4); ctx.clip();
      ctx.fillStyle = 'rgba(5,95,70,0.65)';
      ctx.beginPath(); ctx.roundRect(X(1075), Y(450), W(295), H(165), 4); ctx.fill();
      ctx.fillStyle = 'rgba(6,120,88,0.82)';
      ctx.fillRect(X(1075), Y(444), W(295), H(10));
      ctx.fillStyle = 'rgba(4,78,58,0.80)';
      ctx.beginPath(); ctx.roundRect(X(1090), Y(415), W(60), H(42), 5); ctx.fill();
      ctx.beginPath(); ctx.roundRect(X(1200), Y(415), W(60), H(42), 5); ctx.fill();
      ctx.beginPath(); ctx.roundRect(X(1312), Y(415), W(50), H(42), 5); ctx.fill();
      ctx.strokeStyle = 'rgba(16,185,129,0.70)'; ctx.lineWidth = W(2);
      for (let i = 0; i < 5; i++) {
        ctx.beginPath(); ctx.moveTo(X(1095+i*9), Y(415)); ctx.lineTo(X(1095+i*9), Y(457)); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(X(1205+i*9), Y(415)); ctx.lineTo(X(1205+i*9), Y(457)); ctx.stroke();
      }
      ctx.fillStyle = 'rgba(52,211,153,0.55)';
      for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.roundRect(X(1085+i*44), Y(465), W(32), H(22), 3); ctx.fill(); }
      ctx.fillStyle = 'rgba(5,95,70,0.82)';
      ctx.beginPath(); ctx.roundRect(X(1219), Y(0), W(12), H(450)); ctx.fill();
      ctx.strokeStyle = 'rgba(4,78,58,0.75)'; ctx.lineWidth = W(3);
      for (let seg = 0; seg < 7; seg++) {
        const y0 = seg*60, y1 = (seg+1)*60;
        const hw0 = 5+70*(1-seg/7), hw1 = 5+70*(1-(seg+1)/7);
        ctx.beginPath(); ctx.moveTo(X(1225-hw0), Y(y0)); ctx.lineTo(X(1225+hw1), Y(y1)); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(X(1225+hw0), Y(y0)); ctx.lineTo(X(1225-hw1), Y(y1)); ctx.stroke();
      }
      ctx.fillStyle = 'rgba(5,95,70,0.85)';
      ctx.beginPath(); ctx.roundRect(X(1085), Y(108), W(284), H(11), 3); ctx.fill();
      ctx.beginPath(); ctx.roundRect(X(1110), Y(195), W(234), H(9),  3); ctx.fill();
      ctx.beginPath(); ctx.roundRect(X(1135), Y(282), W(184), H(8),  3); ctx.fill();
      ctx.fillStyle = 'rgba(52,211,153,0.85)';
      [1085,1148,1225,1302,1368].forEach(ix => { ctx.beginPath(); ctx.arc(X(ix), Y(113), W(7), 0, Math.PI*2); ctx.fill(); });
      [1110,1167,1225,1283,1343].forEach(ix => { ctx.beginPath(); ctx.arc(X(ix), Y(200), W(6), 0, Math.PI*2); ctx.fill(); });
      const blink2 = p >= 0.98 ? 0.5 + 0.5 * Math.sin(t * 4.2) : 0.9;
      ctx.fillStyle = `rgba(52,211,153,${blink2})`;
      ctx.beginPath(); ctx.arc(X(1225), Y(4), W(8), 0, Math.PI*2); ctx.fill();
      ctx.fillStyle = `rgba(167,243,208,${blink2 * 0.5})`;
      ctx.beginPath(); ctx.arc(X(1225), Y(4), W(16), 0, Math.PI*2); ctx.fill();
      ctx.restore();
      const sa = Math.max(0, 1 - (p - 0.5) / 0.5);
      if (sa > 0) drawScaffolding(ctx, X(1145), clipTop - H(40), W(160), H(44), sa);
      if (p > 0.02 && p < 0.99) {
        drawDust(ctx, X(1225), clipTop + 4, t);
        drawWorker(ctx, X(1175), clipTop - 2, sx * 6, false);
        drawWorker(ctx, X(1280), clipTop - 2, sx * 6, true);
      }
    }
  }

  /* ══ Crane ══ */
  {
    const craneCanvasX = craneX * cw;
    const lastProg = prog(4);
    const craneAlpha = lastProg > 0.95 ? Math.max(0, 1 - (lastProg - 0.95) / 0.05) : 1;
    if (craneAlpha > 0) {
      ctx.save();
      ctx.globalAlpha *= craneAlpha;
      ctx.strokeStyle = 'rgba(200,80,10,0.88)';
      ctx.fillStyle   = 'rgba(200,80,10,0.88)';
      ctx.lineWidth = W(4);
      ctx.beginPath(); ctx.moveTo(craneCanvasX, GY); ctx.lineTo(craneCanvasX, GY - H(340)); ctx.stroke();
      ctx.lineWidth = W(3.5);
      ctx.beginPath(); ctx.moveTo(craneCanvasX, GY - H(330)); ctx.lineTo(craneCanvasX + W(220), GY - H(330)); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(craneCanvasX, GY - H(330)); ctx.lineTo(craneCanvasX - W(90),  GY - H(330)); ctx.stroke();
      ctx.beginPath(); ctx.roundRect(craneCanvasX - W(106), GY - H(340), W(24), H(20), 3); ctx.fill();
      ctx.beginPath(); ctx.roundRect(craneCanvasX + W(100), GY - H(338), W(18), H(10), 2); ctx.fill();
      ctx.lineWidth = W(2); ctx.strokeStyle = 'rgba(100,40,5,0.65)'; ctx.setLineDash([4,3]);
      ctx.beginPath(); ctx.moveTo(craneCanvasX + W(109), GY - H(328)); ctx.lineTo(craneCanvasX + W(109), GY - H(270)); ctx.stroke();
      ctx.setLineDash([]);
      ctx.strokeStyle = 'rgba(200,80,10,0.88)'; ctx.lineWidth = W(3);
      ctx.beginPath(); ctx.arc(craneCanvasX + W(109), GY - H(264), W(9), 0, Math.PI * 1.6); ctx.stroke();
      ctx.fillStyle = 'rgba(220,100,20,0.82)';
      ctx.beginPath(); ctx.roundRect(craneCanvasX - W(14), GY - H(310), W(22), H(22), 3); ctx.fill();
      ctx.fillStyle = 'rgba(147,197,253,0.72)';
      ctx.beginPath(); ctx.roundRect(craneCanvasX - W(11), GY - H(307), W(8), H(8), 1); ctx.fill();
      ctx.restore();
    }
  }

  ctx.globalAlpha = 1;
}

/* ═══════════════════════════════════════════════════════
   HERO COMPONENT
═══════════════════════════════════════════════════════ */
export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef    = useRef<number>(0);
  const startRef  = useRef<number>(0);
  const craneXRef = useRef(0.05);

  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    startRef.current = performance.now();
    setMounted(true);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const currentCanvas = canvas;
    const currentCtx = ctx;

    const resize = () => { currentCanvas.width = currentCanvas.offsetWidth; currentCanvas.height = currentCanvas.offsetHeight; };
    resize();
    window.addEventListener('resize', resize);

    function loop(now: number) {
      const t  = (now - startRef.current) / 1000;   // raw time
      const ct = t % CYCLE;                           // cyclic time 0 → CYCLE

      // Crane: reset at cycle start, then sweep
      if (ct < 0.3) craneXRef.current = 0.04;
      const targetCX =
        ct < 0.4  ? 0.04 :
        ct < 1.0  ? 0.04 + (ct - 0.4)  / 0.6 * 0.14 :
        ct < 1.7  ? 0.18 + (ct - 1.0)  / 0.7 * 0.18 :
        ct < 2.3  ? 0.36 + (ct - 1.7)  / 0.6 * 0.18 :
        ct < 3.0  ? 0.54 + (ct - 2.3)  / 0.7 * 0.16 :
        ct < 4.0  ? 0.70 + (ct - 3.0)  / 1.0 * 0.18 : 0.88;
      craneXRef.current += (targetCX - craneXRef.current) * 0.04;

      renderFrame(currentCtx, currentCanvas.width, currentCanvas.height, t, ct, craneXRef.current);
      rafRef.current = requestAnimationFrame(loop);
    }

    rafRef.current = requestAnimationFrame(loop);
    return () => { window.removeEventListener('resize', resize); cancelAnimationFrame(rafRef.current); };
  }, []);

  const scrollTo = useCallback((id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  return (
    <>
      <section
        id="home"
        style={{
          minHeight: '100vh',
          background: 'linear-gradient(160deg, #C8D7F5 0%, #D8E4FF 30%, #EEF2FF 60%, #F5EFD6 100%)',
          position: 'relative',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* Blueprint dot grid */}
        <div style={{
          position: 'absolute', inset: 0, pointerEvents: 'none',
          backgroundImage: 'radial-gradient(circle, rgba(30,58,138,0.06) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }} />

        {/* Building canvas */}
        <canvas
          ref={canvasRef}
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 1 }}
        />

        {/* Frosted centre band for text readability */}
        <div style={{
          position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 2,
          background: 'radial-gradient(ellipse 58% 55% at 50% 52%, rgba(238,242,255,0.86) 0%, transparent 100%)',
        }} />

        {/* ════════════════════════════════════════
            STATIC CENTER CONTENT
        ════════════════════════════════════════ */}
        <div style={{
          position: 'relative', zIndex: 10, flex: 1,
          display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center',
          textAlign: 'center',
          padding: '120px 24px 80px',
          opacity: mounted ? 1 : 0,
          transition: 'opacity 0.8s ease 0.3s',
        }}>

          {/* BizSAFE badge */}
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            background: '#F0FDF4', border: '1px solid #BBF7D0',
            color: '#065F46', borderRadius: 100,
            padding: '6px 18px', marginBottom: 24,
            fontSize: 12, fontWeight: 700, letterSpacing: '1px',
            textTransform: 'uppercase', fontFamily: 'Outfit, sans-serif',
          }}>
            <span style={{
              width: 7, height: 7, borderRadius: '50%', background: '#10B981',
              display: 'inline-block', boxShadow: '0 0 6px #10B981',
              animation: 'pulseDot 2s ease-in-out infinite',
            }} />
            BizSAFE Star Certified · Est. 2016 · Singapore
          </div>

          {/* Main headline — static, permanent */}
          <h1 style={{
            fontFamily: 'Outfit, sans-serif', fontWeight: 900,
            fontSize: 'clamp(2.5rem, 5.8vw, 4.6rem)',
            lineHeight: 1.08, color: '#0F172A',
            letterSpacing: '-2px', maxWidth: 820,
            marginBottom: 20,
          }}>
            Energising Every Enterprise
            <span style={{ display: 'block', color: '#1E3A8A' }}>
              From Ground Up
            </span>
          </h1>

          {/* Sub-headline */}
          <p style={{
            fontSize: 17.5, color: '#334155',
            lineHeight: 1.8, maxWidth: 580,
            marginBottom: 32,
          }}>
            Singapore&apos;s trusted partner for electrical testing &amp; commissioning,
            LV/MV/HV/EHV systems, and full industrial E&amp;I installation —
            across power stations, data centres, commercial towers and industrial plants.
          </p>

          {/* Service tag pills */}
          <div style={{
            display: 'flex', flexWrap: 'wrap',
            gap: 10, justifyContent: 'center', marginBottom: 36,
          }}>
            {[
              { icon: '⚡', label: 'Testing & Commissioning', color: '#1E3A8A', bg: '#DBEAFE', border: '#BFDBFE' },
              { icon: '🔌', label: 'LV · MV · HV · EHV',    color: '#065F46', bg: '#D1FAE5', border: '#A7F3D0' },
              { icon: '🏭', label: 'Industrial E&I',          color: '#92400E', bg: '#FEF3C7', border: '#FDE68A' },
              { icon: '🏗️', label: 'Power Stations',          color: '#4C1D95', bg: '#EDE9FE', border: '#C4B5FD' },
              { icon: '🖥️', label: 'Data Centres',            color: '#155E75', bg: '#CFFAFE', border: '#A5F3FC' },
            ].map(tag => (
              <span key={tag.label} style={{
                display: 'inline-flex', alignItems: 'center', gap: 6,
                background: tag.bg, color: tag.color,
                border: `1px solid ${tag.border}`,
                borderRadius: 100, padding: '6px 14px',
                fontSize: 12, fontWeight: 700,
                fontFamily: 'Outfit, sans-serif',
                letterSpacing: '0.4px',
              }}>
                {tag.icon} {tag.label}
              </span>
            ))}
          </div>

          {/* CTA buttons */}
          <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', justifyContent: 'center', marginBottom: 44 }}>
            <button id="hero-cta-quote"    className="btn-primary" onClick={() => scrollTo('#contact')}>
              Get a Free Quote →
            </button>
            <button id="hero-cta-services" className="btn-outline" onClick={() => scrollTo('#services')}>
              View Our Services
            </button>
          </div>

          {/* Stats bar */}
          <div style={{
            display: 'flex', alignItems: 'center',
            gap: 0, flexWrap: 'wrap', justifyContent: 'center',
            background: 'rgba(255,255,255,0.7)',
            border: '1px solid rgba(30,58,138,0.12)',
            borderRadius: 16, padding: '16px 32px',
            backdropFilter: 'blur(8px)',
          }}>
            {[
              { val: '9+',   label: 'Years in Business' },
              { val: '200+', label: 'Projects Completed' },
              { val: '100%', label: 'Safety Record' },
              { val: 'LV–EHV', label: 'All Voltage Levels' },
            ].map((stat, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center' }}>
                {i > 0 && <div style={{ width: 1, height: 36, background: '#CBD5E1', margin: '0 24px' }} />}
                <div style={{ textAlign: 'center', minWidth: 80 }}>
                  <div style={{
                    fontFamily: 'Outfit, sans-serif', fontWeight: 800,
                    fontSize: 22, color: '#1E3A8A', lineHeight: 1,
                  }}>{stat.val}</div>
                  <div style={{ fontSize: 11, color: '#64748B', marginTop: 4, fontWeight: 500, whiteSpace: 'nowrap' }}>
                    {stat.label}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll cue */}
        <div
          onClick={() => scrollTo('#services')}
          style={{
            position: 'absolute', bottom: 26, left: '50%', transform: 'translateX(-50%)',
            zIndex: 20, cursor: 'pointer',
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5,
            opacity: mounted ? 0.6 : 0, transition: 'opacity 1s ease 2s',
          }}
        >
          <span style={{ fontSize: 10, letterSpacing: '2px', textTransform: 'uppercase', color: '#475569', fontFamily: 'Outfit, sans-serif' }}>Scroll</span>
          <div style={{ width: 22, height: 36, border: '1.5px solid #94A3B8', borderRadius: 11, display: 'flex', alignItems: 'flex-start', justifyContent: 'center', paddingTop: 5 }}>
            <div style={{ width: 3, height: 7, background: '#1E3A8A', borderRadius: 2, animation: 'scrollDot 1.8s ease-in-out infinite' }} />
          </div>
        </div>
      </section>

      <style>{`
        @keyframes pulseDot {
          0%, 100% { opacity:1; transform:scale(1); }
          50%       { opacity:0.5; transform:scale(1.5); }
        }
        @keyframes scrollDot {
          0%  { transform:translateY(0); opacity:1; }
          80% { transform:translateY(14px); opacity:0; }
          100%{ transform:translateY(0); opacity:0; }
        }
        @media (max-width: 768px) {
          #home canvas { opacity: 0.65; }
        }
      `}</style>
    </>
  );
}
