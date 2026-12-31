/*
 * ÇÖZÜCÜ (Solver)
 * Bir durumun çözülebilir olup olmadığını derinlemesine arama ile bulur.
 * Kullanım alanları: testler, ipucu sistemi, karıştırma sonrası kontrol.
 */
(function (PK) {
  'use strict';

  function solve(stateOrLevel, maxNodes = 150000) {
    const start = stateOrLevel instanceof PK.Board
      ? PK.Board.fromState(stateOrLevel.serialize())
      : new PK.Board(stateOrLevel);
    const seen = new Set();
    let nodes = 0;
    let path = null;

    function dfs(board, trail) {
      if (board.status === 'won') { path = trail; return true; }
      if (board.status === 'lost' || nodes >= maxNodes) return false;
      const k = board.key();
      if (seen.has(k)) return false;
      seen.add(k);
      nodes++;

      // Önce aktif kamyona uyan sütunları dene (daha hızlı çözüm bulur)
      const order = board.columns.map((c, i) => i).filter(i => board.columns[i].length);
      const a = board.activeColor;
      order.sort((x, y) => (board.top(y).color === a) - (board.top(x).color === a));

      for (const col of order) {
        const next = PK.Board.fromState(board.serialize());
        const r = next.tap(col);
        if (!r.ok) continue;
        if (dfs(next, trail.concat(col))) return true;
      }
      return false;
    }

    const solvable = dfs(start, []);
    return { solvable, nodes, exhausted: nodes >= maxNodes, path };
  }

  // İpucu: çözüme götüren ilk hamle (bulunamazsa aktif renge uyan bir sütun)
  function hint(board, maxNodes = 2500) {
    // Hızlı yol: aktif kamyona uyan (kilitsiz) bir koli varsa onu göster; arama yapmaya gerek yok
    const a0 = board.activeColor;
    const quick = board.columns.findIndex(c => c.length && c[c.length - 1].color === a0 && !c[c.length - 1].lockGroup);
    if (quick >= 0) return quick;
    const r = solve(board, maxNodes);
    if (r.solvable && r.path && r.path.length) return r.path[0];
    const a = board.activeColor;
    const i = board.columns.findIndex(c => c.length && c[c.length - 1].color === a);
    return i;
  }

  PK.Solver = { solve, hint };
})(globalThis.PK = globalThis.PK || {});
