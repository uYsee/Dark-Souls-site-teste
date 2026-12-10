(function () {
  var mount = document.getElementById('game-selector');
  if (!mount) return;

  var section = document.body.getAttribute('data-section');
  var games = [
    { id: 'ds1', title: 'DARK SOULS I' },
    { id: 'ds2', title: 'DARK SOULS II' },
    { id: 'ds3', title: 'DARK SOULS III' }
  ];
  var params = new URLSearchParams(window.location.search);
  var selected = params.get(section) || params.get('game');

  if (!games.some(function (game) { return game.id === selected; })) {
    selected = 'ds1';
  }

  mount.setAttribute('data-selected-game', selected);
  mount.innerHTML = '<p class="selector-label">SELECIONE UMA ERA</p><nav class="game-selector-list" aria-label="Selecionar jogo"></nav>';

  var list = mount.querySelector('.game-selector-list');
  games.forEach(function (game) {
    var link = document.createElement('a');
    link.className = 'game-selector-link' + (game.id === selected ? ' is-active' : '');
    var nextParams = new URLSearchParams(window.location.search);
    nextParams.set('history', section === 'history' ? game.id : (params.get('history') || 'ds1'));
    nextParams.set('classes', section === 'classes' ? game.id : (params.get('classes') || 'ds1'));
    nextParams.delete('game');
    link.href = section + '.html?' + nextParams.toString();
    link.textContent = game.title;
    if (game.id === selected) link.setAttribute('aria-current', 'page');
    list.appendChild(link);
  });

  window.DarkSoulsArchive = window.DarkSoulsArchive || {};
  window.DarkSoulsArchive.selectedGame = selected;
}());
