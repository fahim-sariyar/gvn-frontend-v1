/* Charts. Figures come from GVN.stats in data.js.
   Add <canvas data-chart="annual|cumulative"> inside .chart-box. */
(function () {
  const { $$, tx } = window.UI;
  const css = n => getComputedStyle(document.documentElement).getPropertyValue(n).trim();
  const st = GVN.stats;
  const total = st.placements.map((_, i) => st.placements.slice(0, i + 1).reduce((a, b) => a + b, 0));
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const live = [];

  const T = { year: 'Year', placed: 'Placements', total: 'Total placements', sample: 'sample figures' };

  const kinds = {
    annual: () => ({ type: 'bar', labels: st.years, data: st.placements, label: T.placed, head: T.year, set: { backgroundColor: css('--chart-1'), borderRadius: { topLeft: 4, topRight: 4 }, maxBarThickness: 34 } }),
    cumulative: () => ({ type: 'line', labels: st.years, data: total, label: T.total, head: T.year, set: { borderColor: css('--chart-2'), backgroundColor: css('--chart-2'), pointBorderColor: css('--surface'), borderWidth: 2, pointBorderWidth: 2, pointRadius: 5, pointHoverRadius: 7, tension: 0 } })
  };

  function draw() {
    live.splice(0).forEach(c => c.destroy());
    $$('canvas[data-chart]').forEach(cv => {
      const k = kinds[cv.dataset.chart](), y = k.axis === 'y', font = { family: '"Hind Siliguri", sans-serif', size: 14 };
      const value = { beginAtZero: true, border: { display: false }, grid: { color: css('--line') }, ticks: { color: css('--muted'), font, precision: 0, maxTicksLimit: 6 } };
      const cat = { grid: { display: false }, border: { color: css('--field') }, ticks: { color: css('--muted'), font, autoSkip: false } };
      live.push(new Chart(cv, {
        type: k.type, data: { labels: k.labels, datasets: [{ label: k.label, data: k.data, ...k.set }] },
        options: {
          indexAxis: y ? 'y' : 'x', responsive: true, maintainAspectRatio: false, animation: still ? false : { duration: 700 },
          interaction: { mode: 'index', axis: y ? 'y' : 'x', intersect: false }, scales: y ? { x: value, y: cat } : { x: cat, y: value },
          plugins: { legend: { display: false }, tooltip: { backgroundColor: css('--navy-deep'), titleFont: font, bodyFont: font, padding: 11, displayColors: false } }
        }
      }));
      cv.setAttribute('role', 'img');
      cv.setAttribute('aria-label', `${k.label}${st.verified ? '' : ` (${T.sample})`}: ${k.labels.map((l, i) => `${l} ${k.data[i]}`).join(', ')}`);
      const box = cv.closest('.chart-box');
      const wasOpen = box.nextElementSibling?.open;
      if (box.nextElementSibling?.matches('.table-view')) box.nextElementSibling.remove();
      box.insertAdjacentHTML('afterend', `<details class="table-view"${wasOpen ? ' open' : ''}><summary>${tx('View as table')}</summary><table><thead><tr><th>${tx(k.head)}</th><th class="num">${tx(k.label)}</th></tr></thead><tbody>${k.labels.map((l, i) => `<tr><td>${l}</td><td class="num">${k.data[i]}</td></tr>`).join('')}</tbody></table></details>`);
    });
    $$('[data-verified-only]').forEach(n => { n.hidden = !st.verified; });
    $$('[data-sample-note]').forEach(n => { n.hidden = st.verified; });
  }
  document.addEventListener('gvn:refresh', draw);
  $$('[data-verified-only]').forEach(n => { n.hidden = !st.verified; });
  document.fonts.ready.then(draw);
})();
