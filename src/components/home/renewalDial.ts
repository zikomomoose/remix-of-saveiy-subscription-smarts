export const getRenewalBeat = (progress: number): number => progress >= .72 ? 2 : progress >= .24 ? 1 : 0;

export const clampProgress = (value: number): number => Math.min(1, Math.max(0, value));

export function ease(start: number, end: number, value: number): number {
  const t = clampProgress((value - start) / (end - start));
  return t * t * (3 - 2 * t);
}

const TAU = Math.PI * 2;

export function drawRenewalDial(canvas: HTMLCanvasElement, progress: number): boolean {
  const w = canvas.clientWidth;
  const h = canvas.clientHeight;
  if (!w || !h) return false;
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  const width = Math.round(w * ratio);
  const height = Math.round(h * ratio);
  if (canvas.width !== width || canvas.height !== height) {
    canvas.width = width;
    canvas.height = height;
  }
  const context = canvas.getContext('2d');
  if (!context) return false;
  const ctx = context;
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  ctx.clearRect(0, 0, w, h);

  const opening = ease(.02, .41, progress);
  const closing = ease(.54, 1, progress);
  const spread = opening * (1 - closing);
  const scale = Math.min(w / 520, h / 447) * (1 - .085 * spread);
  const x = w * .503;
  const y = h * .477;
  const angle = -.255 + spread * .13;
  const stage = getRenewalBeat(progress);
  const tone = stage === 1 ? '#e2ad76' : '#8bdfbb';
  const text = [
    ['FREE TRIAL', '15 JUN', '₹0 TODAY'],
    ['FIRST CHARGE', '22 JUN', '₹499 A MONTH'],
    ['TRIAL ENDS TOMORROW', '21 JUN', '₹499 DUE 22 JUN']
  ][stage];

  function gradient(stops: [number, string][], radius = 160) {
    const light = ctx.createLinearGradient(-radius, -radius, radius, radius);
    for (const [at, color] of stops) light.addColorStop(at, color);
    return light;
  }
  function disc(radius: number, fill: CanvasGradient | string) {
    ctx.beginPath();
    ctx.arc(0, 0, radius, 0, TAU);
    ctx.fillStyle = fill;
    ctx.fill();
  }
  function ring(outer: number, inner: number, fill: CanvasGradient | string) {
    ctx.beginPath();
    ctx.arc(0, 0, outer, 0, TAU);
    ctx.moveTo(inner, 0);
    ctx.arc(0, 0, inner, 0, TAU);
    ctx.fillStyle = fill;
    ctx.fill('evenodd');
  }
  function strokeArc(radius: number, start: number, end: number, color: string, width: number) {
    ctx.beginPath();
    ctx.arc(0, 0, radius, start, end);
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.stroke();
  }
  function layer(dx: number, dy: number, tilt: number, turn: number, paint: () => void) {
    ctx.save();
    ctx.translate(x + dx * scale, y + dy * scale);
    ctx.rotate(angle + turn);
    ctx.scale(scale, scale * tilt);
    paint();
    ctx.restore();
  }

  ctx.save();
  ctx.translate(x - 3 * scale, y + 133 * scale);
  ctx.scale(1, .28);
  const shadow = ctx.createRadialGradient(0, 0, 9, 0, 0, 176 * scale);
  shadow.addColorStop(0, '#010805c9');
  shadow.addColorStop(.48, '#01080573');
  shadow.addColorStop(1, '#01080500');
  disc(180 * scale, shadow);
  ctx.restore();

  const backX = -91 * spread;
  const backY = 9 + 71 * spread;
  for (let depth = 15; depth > 0; depth -= 2) {
    layer(backX + depth * .13, backY + depth * .70, .73, -.06 * spread, () => {
      disc(169, gradient([[0,'#517c61'],[.23,'#274735'],[.54,'#142a21'],[.84,'#07160f'],[1,'#254939']]));
    });
  }
  layer(backX, backY, .73, -.06 * spread, () => {
    disc(169, gradient([[0,'#9ab79a'],[.18,'#476551'],[.5,'#14382a'],[.78,'#14251f'],[1,'#597b63']]));
    disc(160, gradient([[0,'#284e3c'],[.36,'#132e23'],[.71,'#0b2018'],[1,'#08170f']]));
    for (let i = 0; i < 25; i++) {
      strokeArc(110 + i * 1.86, 0, TAU, i % 6 === 0 ? '#b0c5aa30' : '#a1cbb516', .7);
    }
    strokeArc(166, 3.50, 5.08, '#b3cbb98a', 1.25);
  });

  layer(-32 * spread, 5 + 38 * spread, .74 - .06 * spread, -.20 * spread, () => {
    ctx.beginPath();
    const teeth = 44;
    for (let i = 0; i < teeth * 4; i++) {
      const a = i * TAU / (teeth * 4);
      const r = i % 4 === 1 || i % 4 === 2 ? 151 : 144;
      const pointX = Math.cos(a) * r;
      const pointY = Math.sin(a) * r;
      if (i === 0) ctx.moveTo(pointX, pointY);
      else ctx.lineTo(pointX, pointY);
    }
    ctx.closePath();
    ctx.moveTo(101, 0);
    ctx.arc(0, 0, 101, 0, TAU);
    ctx.fillStyle = gradient([[0,'#94aa83'],[.27,'#4a6855'],[.48,'#294838'],[.72,'#142d22'],[1,'#738b78']]);
    ctx.fill('evenodd');
    ring(137, 123, gradient([[0,'#172d24'],[.32,'#729078'],[.55,'#365142'],[1,'#162a22']]));
    strokeArc(142, 3.46, 5.28, '#d1dfbc75', 1.2);
    for (let i = 0; i < 8; i++) {
      const t = ((i + .5) / 8) * TAU;
      ctx.save();
      ctx.translate(Math.cos(t) * 130, Math.sin(t) * 130);
      disc(3.2, '#0a1a13');
      strokeArc(3.2, .15, 3.5, '#b0c8ad9e', .6);
      ctx.restore();
    }
  });

  layer(25 * spread, -3 - 21 * spread, .75, .16 * spread, () => {
    ring(157, 104, gradient([[0,'#6d8a72'],[.20,'#284c3b'],[.41,'#10281d'],[.72,'#0a1d14'],[1,'#4c6b56']]));
    ring(153, 149, '#b0ccb246');
    for (let i = 0; i < 72; i++) {
      const t = i * TAU / 72;
      const major = i % 6 === 0;
      const a = major ? 129 : 135;
      ctx.beginPath();
      ctx.moveTo(Math.cos(t) * a, Math.sin(t) * a);
      ctx.lineTo(Math.cos(t) * 146, Math.sin(t) * 146);
      ctx.strokeStyle = major ? '#d2e4d1c2' : '#9abdac63';
      ctx.lineWidth = major ? 1.45 : .74;
      ctx.stroke();
    }
    const marker = -2.09 + 3.35 * ease(0, .43, progress) - .48 * closing;
    strokeArc(138, marker - .18, marker + .18, tone, 3.1);
    ctx.save();
    ctx.translate(Math.cos(marker) * 138, Math.sin(marker) * 138);
    disc(3.4, tone);
    ctx.restore();
  });

  layer(102 * spread, -9 - 75 * spread, .765 + .027 * spread, .13 * spread, () => {
    ring(176, 151, gradient([[0,'#c2d4b4'],[.14,'#729984'],[.34,'#355a46'],[.56,'#0d2b20'],[.77,'#284a3a'],[1,'#99af8e']]));
    ring(173, 169, '#091b13b0');
    ring(167, 159, gradient([[0,'#b1ccad'],[.35,'#628270'],[.63,'#183326'],[1,'#5f9373']]));
    strokeArc(175, 3.44, 5.21, '#e5ead3cc', 1.2);
    strokeArc(153, -.42, 2.74, '#030c087c', 1.6);
  });

  layer(48 * spread, -11 - 36 * spread, .81, .16 * spread, () => {
    disc(109, gradient([[0,'#749d86'],[.20,'#2f6050'],[.49,'#193c30'],[.78,'#091b14'],[1,'#628975']], 113));
    disc(102, gradient([[0,'#254f3e'],[.25,'#183c30'],[.62,'#0b2219'],[1,'#071710']], 109));
    for (let i = 0; i < 16; i++) {
      strokeArc(65 + i * 2.1, .4, TAU + .4, i % 4 === 0 ? '#87ac9616' : '#83a6910d', .55);
    }
    strokeArc(104, 3.3, 5.31, '#c0dec0a7', 1);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '800 10px Manrope, system-ui, sans-serif';
    ctx.fillStyle = tone;
    ctx.fillText(text[0], 0, -34, 173);
    ctx.font = '400 59px "Instrument Serif", Georgia, serif';
    ctx.fillStyle = '#f2ede1';
    ctx.fillText(text[1], 0, 6, 179);
    ctx.beginPath();
    ctx.moveTo(-35, 37);
    ctx.lineTo(35, 37);
    ctx.strokeStyle = '#a7c9b16b';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.font = '750 11px Manrope, system-ui, sans-serif';
    ctx.fillStyle = '#b7d3c2';
    ctx.fillText(text[2], 0, 54, 178);
  });
  return true;
}
