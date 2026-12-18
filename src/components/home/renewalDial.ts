const tau = Math.PI * 2;
const dialFaces = [["Free trial", "15 JUN", "₹0 TODAY"], ["First charge", "22 JUN", "₹499 A MONTH"], ["Trial ends tomorrow", "21 JUN", "₹499 DUE 22 JUN"]];
export const chapterStarts = [0, .26, .68];
export const chapterStops = [0, .43, .93];
export function clampProgress(value: number) {
  return Math.max(0, Math.min(1, value));
}
export function easedRange(start: number, end: number, value: number) {
  const t = clampProgress((value - start) / (end - start));
  return t * t * (3 - 2 * t);
}
export function renewalChapter(progress: number) {
  return progress >= chapterStarts[2] ? 2 : progress >= chapterStarts[1] ? 1 : 0;
}

export function chapterWeights(progress: number) {
  const first = chapterStarts[1];
  const second = chapterStarts[2];
  return [
    1 - easedRange(first - .072, first + .032, progress),
    easedRange(first - .032, first + .072, progress) * (1 - easedRange(second - .072, second + .032, progress)),
    easedRange(second - .032, second + .072, progress),
  ];
}

export function paintRenewalDial(context: CanvasRenderingContext2D, width: number, height: number, progress: number) {
  context.clearRect(0, 0, width, height);
  const opening = easedRange(.02, .41, progress);
  const closing = easedRange(.51, .92, progress);
  const separation = opening * (1 - closing);
  const scale = Math.min(width / 520, height / 447) * (1 - .085 * separation);
  const centerX = width * .503;
  const centerY = height * .477;
  const rotation = -.255 + separation * .13;
  const weights = chapterWeights(progress);
  const amber = easedRange(.18, .35, progress) * (1 - easedRange(.57, .77, progress));
  const accent = "rgb(" + Math.round(139 + 87 * amber) + "," + Math.round(223 - 50 * amber) + "," + Math.round(187 - 69 * amber) + ")";
  function metal(stops: [number, string][], radius = 160) {
    const gradient = context.createLinearGradient(-radius, -radius, radius, radius);
    for (const [position, color] of stops) gradient.addColorStop(position, color);
    return gradient;
  }
  function disc(radius: number, fill: string | CanvasGradient) {
    context.beginPath();
    context.arc(0, 0, radius, 0, tau);
    context.fillStyle = fill;
    context.fill();
  }
  function ring(outer: number, inner: number, fill: string | CanvasGradient) {
    context.beginPath();
    context.arc(0, 0, outer, 0, tau);
    context.moveTo(inner, 0);
    context.arc(0, 0, inner, 0, tau);
    context.fillStyle = fill;
    context.fill("evenodd");
  }
  function arc(radius: number, start: number, end: number, color: string, width: number) {
    context.beginPath();
    context.arc(0, 0, radius, start, end);
    context.strokeStyle = color;
    context.lineWidth = width;
    context.stroke();
  }
  function layer(x: number, y: number, tilt: number, turn: number, paint: () => void) {
    context.save();
    context.translate(centerX + x * scale, centerY + y * scale);
    context.rotate(rotation + turn);
    context.scale(scale, scale * tilt);
    paint();
    context.restore();
  }
  context.save();
  context.translate(centerX - 3 * scale, centerY + 133 * scale);
  context.scale(1, .28);
  const shadow = context.createRadialGradient(0, 0, 9 * scale, 0, 0, 176 * scale);
  shadow.addColorStop(0, "#010805c9");
  shadow.addColorStop(.48, "#01080573");
  shadow.addColorStop(1, "#01080500");
  disc(180 * scale, shadow);
  context.restore();
  const backX = -91 * separation;
  const backY = 9 + 71 * separation;
  for (let depth = 15; depth > 0; depth -= 2) {
    layer(backX + depth * .13, backY + depth * .7, .73, 0, () => {
      disc(169, metal([[0, "#517c61"], [.23, "#274735"], [.54, "#142a21"], [.84, "#07160f"], [1, "#254939"]]));
    });
  }
  layer(backX, backY, .73, -.06 * separation, () => {
    disc(169, metal([[0, "#9ab79a"], [.18, "#476551"], [.5, "#14382a"], [.78, "#14251f"], [1, "#597b63"]]));
    disc(160, metal([[0, "#284e3c"], [.36, "#132e23"], [.71, "#0b2018"], [1, "#08170f"]]));
    for (let i = 0; i < 25; i++) {
      arc(110 + i * 1.86, 0, tau, i % 6 === 0 ? "#b0c5aa30" : "#a1cbb516", .7);
    }
    arc(166, 3.5, 5.08, "#b3cbb98a", 1.25);
  });
  layer(-32 * separation, 5 + 38 * separation, .74 - .06 * separation, -.2 * separation, () => {
    context.beginPath();
    const segments = 44 * 4;
    for (let i = 0; i < segments; i++) {
      const angle = i * tau / segments;
      const radius = i % 4 === 1 || i % 4 === 2 ? 151 : 144;
      const x = Math.cos(angle) * radius;
      const y = Math.sin(angle) * radius;
      if (i === 0) context.moveTo(x, y);else context.lineTo(x, y);
    }
    context.closePath();
    context.moveTo(101, 0);
    context.arc(0, 0, 101, 0, tau);
    context.fillStyle = metal([[0, "#94aa83"], [.27, "#4a6855"], [.48, "#294838"], [.72, "#142d22"], [1, "#738b78"]]);
    context.fill("evenodd");
    ring(137, 123, metal([[0, "#172d24"], [.32, "#729078"], [.55, "#365142"], [1, "#162a22"]]));
    arc(142, 3.46, 5.28, "#d1dfbc75", 1.2);
    for (let i = 0; i < 8; i++) {
      const pin = (i + .5) * tau / 8;
      context.save();
      context.translate(Math.cos(pin) * 130, Math.sin(pin) * 130);
      disc(3.2, "#0a1a13");
      arc(3.2, .15, 3.5, "#b0c8ad9e", .6);
      context.restore();
    }
  });
  layer(25 * separation, -3 - 21 * separation, .75, .16 * separation, () => {
    ring(157, 104, metal([[0, "#6d8a72"], [.2, "#284c3b"], [.41, "#10281d"], [.72, "#0a1d14"], [1, "#4c6b56"]]));
    ring(153, 149, "#b0ccb246");
    for (let i = 0; i < 72; i++) {
      const angle = i * tau / 72;
      const major = i % 6 === 0;
      const inner = major ? 129 : 135;
      context.beginPath();
      context.moveTo(Math.cos(angle) * inner, Math.sin(angle) * inner);
      context.lineTo(Math.cos(angle) * 146, Math.sin(angle) * 146);
      context.strokeStyle = major ? "#d2e4d1c2" : "#9abdac63";
      context.lineWidth = major ? 1.45 : .74;
      context.stroke();
    }
    const marker = -2.09 + 3.35 * easedRange(0, .43, progress) - .48 * closing;
    arc(138, marker - .18, marker + .18, accent, 3.1);
  });
  layer(102 * separation, -9 - 75 * separation, .765 + .027 * separation, .13 * separation, () => {
    ring(176, 151, metal([[0, "#c2d4b4"], [.14, "#729984"], [.34, "#355a46"], [.56, "#0d2b20"], [.77, "#284a3a"], [1, "#99af8e"]]));
    ring(173, 169, "#091b13b0");
    ring(167, 159, metal([[0, "#b1ccad"], [.35, "#628270"], [.63, "#183326"], [1, "#5f9373"]]));
    arc(175, 3.44, 5.21, "#e5ead3cc", 1.2);
    arc(153, -.42, 2.74, "#030c087c", 1.6);
  });
  layer(48 * separation, -11 - 36 * separation, .81, .16 * separation, () => {
    disc(109, metal([[0, "#749d86"], [.2, "#2f6050"], [.49, "#193c30"], [.78, "#091b14"], [1, "#628975"]], 113));
    disc(102, metal([[0, "#254f3e"], [.25, "#183c30"], [.62, "#0b2219"], [1, "#071710"]], 109));
    for (let i = 0; i < 16; i++) {
      arc(65 + i * 2.1, .4, tau + .4, i % 4 === 0 ? "#87ac9616" : "#83a6910d", .55);
    }
    arc(104, 3.3, 5.31, "#c0dec0a7", 1);
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.beginPath();
    context.moveTo(-35, 37);
    context.lineTo(35, 37);
    context.strokeStyle = "#a7c9b16b";
    context.lineWidth = 1;
    context.stroke();
    weights.forEach((alpha, index) => {
      if (alpha < .002) return;
      const [label, date, amount] = dialFaces[index];
      const direction = progress < chapterStarts[index] ? 1 : -1;
      const offset = (1 - alpha) * 7 * direction;
      context.save();
      context.globalAlpha = alpha;
      context.font = '700 10px Manrope, system-ui, sans-serif';
      context.fillStyle = index === 1 ? "#e2ad76" : "#8bdfbb";
      context.fillText(label.toUpperCase(), 0, -34 + offset, 173);
      context.font = '400 59px "Instrument Serif", Georgia, serif';
      context.fillStyle = "#f2ede1";
      context.fillText(date, 0, 6 + offset, 179);
      context.font = '700 11px Manrope, system-ui, sans-serif';
      context.fillStyle = "#b7d3c2";
      context.fillText(amount, 0, 54 + offset, 178);
      context.restore();
    });
  });
}
