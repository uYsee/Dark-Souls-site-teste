(function () {
  function renderCharacter(gameData, character) {
    var image = document.getElementById('character-portrait');
    var name = document.getElementById('character-name');
    var level = document.getElementById('character-level');
    var description = document.getElementById('character-description');
    if (!image || !name || !level || !description) return;

    image.src = character.portrait;
    image.alt = 'Ilustração provisória de ' + character.name + ' em ' + gameData.title;
    name.textContent = character.name;
    level.textContent = 'Nível inicial ' + character.level;
    description.textContent = character.description;
  }

  window.DarkSoulsArchive = window.DarkSoulsArchive || {};
  window.DarkSoulsArchive.renderCharacter = renderCharacter;
}());
