// Rivera Household Budget — small inline-SVG chart helpers (no libraries).

export function donutChart(slices, size = 260) {
  // slices: [{label, value, color}] — values must be >= 0.
  const total = slices.reduce((s, x) => s + x.value, 0) || 1;
  const cx = size / 2, cy = size / 2, r = size / 2 - 14, inner = r - 34;
  let angle = -Math.PI / 2;
  const parts = [];
  for (const s of slices) {
    if (s.value <= 0) continue;
    const frac = s.value / total;
    const a0 = angle, a1 = angle + frac * Math.PI * 2;
    angle = a1;
    const large = frac > 0.5 ? 1 : 0;
    const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
    const xi1 = cx + inner * Math.cos(a1), yi1 = cy + inner * Math.sin(a1);
    const xi0 = cx + inner * Math.cos(a0), yi0 = cy + inner * Math.sin(a0);
    parts.push(`<path d="M ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)} L ${xi1.toFixed(1)} ${yi1.toFixed(1)} A ${inner} ${inner} 0 ${large} 0 ${xi0.toFixed(1)} ${yi0.toFixed(1)} Z" fill="${s.color}"><title>${s.label}: $${s.value.toFixed(0)}</title></path>`);
  }
  return `<svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" role="img" aria-label="Spending by category donut chart">${parts.join('')}<text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="15" fill="#6b7280">Living costs</text><text x="${cx}" y="${cy + 20}" text-anchor="middle" font-size="21" font-weight="700" fill="#1f2937">$${total.toLocaleString('en-US', { maximumFractionDigits: 0 })}</text></svg>`;
}

export function barsChart(rows, width = 560, height = 240) {
  // rows: [{label, income, spent}] — grouped bars, income green, spending amber.
  const max = Math.max(1, ...rows.flatMap((r) => [r.income, r.spent]));
  const padL = 8, padB = 26, padT = 12;
  const slot = (width - padL) / rows.length;
  const bw = Math.min(26, slot / 3);
  const scale = (v) => (v / max) * (height - padB - padT);
  let out = `<svg viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" role="img" aria-label="Income versus spending by month bar chart">`;
  rows.forEach((r, i) => {
    const label = r.label ?? r.month ?? '';
    const x = padL + i * slot + slot / 2;
    const ih = scale(r.income), sh = scale(r.spent);
    out += `<rect x="${(x - bw - 3).toFixed(1)}" y="${(height - padB - ih).toFixed(1)}" width="${bw}" height="${ih.toFixed(1)}" fill="#1d6b4f"><title>${label} income $${r.income}</title></rect>`;
    out += `<rect x="${(x + 3).toFixed(1)}" y="${(height - padB - sh).toFixed(1)}" width="${bw}" height="${sh.toFixed(1)}" fill="#d97706"><title>${label} spending $${r.spent}</title></rect>`;
    out += `<text x="${x.toFixed(1)}" y="${height - 8}" text-anchor="middle" font-size="13" fill="#6b7280">${label}</text>`;
  });
  out += '</svg>';
  return out;
}

export function legendHTML(slices) {
  return `<div class="legend">${slices.filter((s) => s.value > 0).map((s) =>
    `<span><span class="swatch" style="background:${s.color}"></span>${s.label} — $${Math.round(s.value).toLocaleString('en-US')}</span>`).join('')}</div>`;
}
