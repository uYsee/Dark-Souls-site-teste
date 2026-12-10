(function () {
  var gameId = window.DarkSoulsArchive && window.DarkSoulsArchive.selectedGame;
  var content = document.getElementById('history-content');
  var history = window.DarkSoulsArchive && window.DarkSoulsArchive.history;

  if (!content || !history || !history[gameId]) {
    if (content) content.textContent = 'Não foi possível carregar a história selecionada.';
    return;
  }

  content.innerHTML = history[gameId];
  var gameTitle = content.querySelector('h1');
  if (gameTitle) {
    var titleText = gameTitle.textContent;
    var heading = document.createElement('h2');
    heading.className = 'history-title';
    heading.textContent = titleText;
    gameTitle.parentNode.replaceChild(heading, gameTitle);
    document.title = 'História de ' + titleText + ' | Dark Souls Archive';
  }
}());
