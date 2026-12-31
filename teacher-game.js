(() => {
  const parseWords = text => String(text || '').split(/[\n,]+/).map(s => s.trim().toLowerCase()).filter(s => /^[a-z]{2,12}$/.test(s));
  const game = {
    id: 'cheese',
    name: 'Cheese Moon Rocket',
    path: '/cheese-moon-rocket/',
    defaults: { grade: 'keep', words: '' },
    fields: [
      { key: 'grade', label: 'Grade for this class', type: 'select', options: [['keep', 'Let the child pick'], ['K', 'Kindergarten'], ['1', 'First grade'], ['2', 'Second grade']] },
      { key: 'words', label: 'Custom word list for letters and Word Builder', type: 'textarea', hint: 'One short word per line. Use words the game can picture: apple, ball, car, dinosaur, egg, fish, ghost, hat, jet, key, lion, moon, octopus, pig, rocket, sun, truck, umbrella, worm.' },
    ],
    normalize(s) {
      const words = Array.isArray(s.words) ? s.words : parseWords(s.words);
      return { grade: s.grade || 'keep', words, wordText: Array.isArray(s.words) ? s.words.join('\n') : (s.words || '') };
    },
    apply(s) { if (window.CheeseMoonApply) CheeseMoonApply(s); },
    worksheet(s, key) {
      const words = (s.words && s.words.length ? s.words : parseWords(s.wordText)).slice(0, 20);
      const rows = words.map((w, i) => `<tr><td>${i + 1}</td><td>${key ? w : w[0] + ' _'.repeat(Math.max(1, w.length - 1))}</td><td>${key ? w[0].toUpperCase() : ''}</td></tr>`).join('');
      TeacherPack.printHtml('Cheese Moon Rocket worksheet', `<h1>Cheese Moon Rocket</h1><p>${key ? 'Answer key' : 'Worksheet'} · ${s.grade === 'keep' ? 'Any grade' : s.grade}</p>
        <table><thead><tr><th>#</th><th>Word</th><th>First letter</th></tr></thead><tbody>${rows || '<tr><td colspan="3">Add a custom word list first.</td></tr>'}</tbody></table>`);
    },
  };
  function boot() {
    if (!window.TeacherPack) return;
    const linked = TeacherPack.applyClassLink(game);
    if (!linked && TeacherPack.classOn('cheese')) game.apply(TeacherPack.classSettings('cheese'));
    TeacherPack.addButton(game);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
