(function () {
  var archive = window.DarkSoulsArchive;
  var gameData = archive && archive.classes && archive.selectedGame && archive.classes[archive.selectedGame];
  var hud = document.getElementById('character-hud');
  var title = document.getElementById('class-game-title');

  if (!hud || !title) return;
  if (!gameData) {
    title.textContent = 'Dados de classe indisponíveis';
    return;
  }

  hud.classList.add(gameData.theme);
  hud.setAttribute('data-game', gameData.id);
  title.textContent = gameData.title;
  document.title = 'Classes de ' + gameData.title + ' | Dark Souls Archive';
  document.getElementById('class-note').textContent = gameData.note;

  var params = new URLSearchParams(window.location.search);
  var selectedId = archive.renderClassSelector(gameData, params.get('class'));
  var selectedCharacter = gameData.classes.find(function (item) { return item.id === selectedId; });

  function render(character) {
    character.portrait = 'img/characters/' + gameData.id + '/' + character.id + '.png';
    archive.renderCharacter(gameData, character);
    archive.renderAttributes(gameData, character);
    archive.renderEquipment(character);
  }

  render(selectedCharacter);
  window.addEventListener('archive:classchange', function (event) {
    render(event.detail);
  });
}());
