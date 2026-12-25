{
  // Source: walk-forward backtest, one row per match state (share of points won by player 1's side).
  const rows = [
    ['Favorite, match start', 74.8, 75.6],
    ['Even match, start', 48.4, 50.0],
    ['Lost set 1, ahead in set 2', 46.6, 49.9],
    ['Underdog, match start', 26.6, 25.4],
    ['Lost set 1, starting set 2', 22.1, 22.3],
    ['Two sets down', 6.9, 5.6],
    ['Lost set 1, behind in set 2', 5.5, 5.2],
  ];
  document.getElementById('bars').innerHTML = rows.map(([label, model, actual]) =>
    `<div class="row"><span>${label}</span><div><i class="m" style="width:${model}%"></i><b>${model.toFixed(1)}%</b></div><div><i class="a" style="width:${actual}%"></i><b>${actual.toFixed(1)}%</b></div></div>`
  ).join('');

  // Source: out-of-sample backtest summary in the bot's README, 2016 to 2026.
  const sharpe = [
    ['One stock, one strategy (average)', 0.40],
    ['ETF-only basket', 0.73],
    ['Holding the S&P 500', 0.87],
    ['Top 10 stock picks together', 1.02],
    ['All 33 stock picks together', 1.20],
  ];
  document.getElementById('sharpe').innerHTML = sharpe.map(([label, v]) =>
    `<div class="row"><span>${label.replace('&', '&amp;')}</span><div><i class="${label.startsWith('Holding') ? 'a' : 'm'}" style="width:${v / 1.2 * 100}%"></i><b>${v.toFixed(2)}</b></div></div>`
  ).join('');
}
