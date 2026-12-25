// ドットコレクション Ver 2.05 以降 ・ フレンド連携 Worker v5 用
// 既存の function normParty(p) の定義名だけを normPartyV5 に変更し、
// この関数を同じスコープに追加します。呼び出し側と D1 の変更は不要です。
// すでに対応している場合は追加しないでください。
function normParty(p) {
  const rows = normPartyV5(p);
  if (!Array.isArray(rows)) return rows;
  const specialSlots = [0, 1, 0, 1, 4, 0, 4];
  function valid(ids) {
    if (!Array.isArray(ids) || ids.length !== 6) return false;
    for (let slot = 0; slot < 6; slot++) {
      const id = ids[slot];
      if (id === -1) continue;
      if (!Number.isInteger(id) || id < 0 || id >= 67) return false;
      if ((id < 60 ? id % 6 : specialSlots[id - 60]) !== slot) return false;
    }
    return true;
  }
  return rows.map((row, i) => {
    const source = p[i];
    if (!Array.isArray(source) || !valid(source[7])) return row;
    const gear = source[7], look = source[8];
    return [...row.slice(0, 7), gear, valid(look) ? look : gear];
  });
}
