(function () {
  var mount = document.getElementById('sidebar-root');
  if (!mount) return;

  var currentSection = document.body.getAttribute('data-section') || '';

  var params = new URLSearchParams(window.location.search);
  var validGames = ['ds1', 'ds2', 'ds3'];
  var historyGame = params.get('history') || params.get('game');
  var classesGame = params.get('classes') || params.get('game');
  historyGame = validGames.indexOf(historyGame) === -1 ? 'ds1' : historyGame;
  classesGame = validGames.indexOf(classesGame) === -1 ? 'ds1' : classesGame;
  var sectionQuery = '?history=' + historyGame + '&classes=' + classesGame;
  var gameSelector = currentSection === 'history' || currentSection === 'classes'
    ? '<div id="game-selector" class="sidebar-game-selector"></div>'
    : '';

  mount.innerHTML =
    '<aside class="archive-sidebar" id="archive-sidebar">' +
      '<a class="archive-brand" href="index.html' + sectionQuery + '">DARK SOULS<span>ARCHIVE</span></a>' +
      '<button class="sidebar-toggle" id="sidebar-toggle" type="button" aria-label="Abrir menu" aria-expanded="false" aria-controls="primary-navigation">&#9776;</button>' +
      '<nav class="primary-navigation" id="primary-navigation" aria-label="Navegação principal">' +
        '<a href="history.html' + sectionQuery + '" class="primary-link' + (currentSection === 'history' ? ' is-active' : '') + '"' + (currentSection === 'history' ? ' aria-current="page"' : '') + '>HISTÓRIA</a>' +
        '<a href="classes.html' + sectionQuery + '" class="primary-link' + (currentSection === 'classes' ? ' is-active' : '') + '"' + (currentSection === 'classes' ? ' aria-current="page"' : '') + '>CLASSES</a>' +
      '</nav>' +
      gameSelector +
      '<div class="sidebar-ornament" aria-hidden="true"><span></span></div>' +
    '</aside>';

  var sidebar = document.getElementById('archive-sidebar');
  var toggle = document.getElementById('sidebar-toggle');

  function setExpanded(expanded) {
    toggle.setAttribute('aria-expanded', expanded ? 'true' : 'false');
    toggle.setAttribute('aria-label', expanded ? 'Fixar ou recolher menu' : 'Abrir menu');
    toggle.textContent = expanded ? '\u00d7' : '\u2630';
  }

  toggle.addEventListener('click', function () {
    var pinned = sidebar.classList.contains('is-pinned');
    if (pinned) {
      sidebar.classList.remove('is-pinned');
      sidebar.classList.add('is-collapsed-by-click');
      setExpanded(false);
    } else {
      sidebar.classList.remove('is-collapsed-by-click');
      sidebar.classList.add('is-pinned');
      setExpanded(true);
    }
  });

  sidebar.addEventListener('mouseenter', function () {
    setExpanded(true);
  });

  sidebar.addEventListener('mouseleave', function () {
    sidebar.classList.remove('is-collapsed-by-click');
    if (!sidebar.classList.contains('is-pinned')) setExpanded(false);
  });

  sidebar.addEventListener('focusin', function () {
    setExpanded(true);
  });

  sidebar.addEventListener('focusout', function (event) {
    if (!sidebar.contains(event.relatedTarget) && !sidebar.classList.contains('is-pinned')) {
      setExpanded(false);
    }
  });

  sidebar.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && sidebar.classList.contains('is-pinned')) {
      sidebar.classList.remove('is-pinned');
      sidebar.classList.add('is-collapsed-by-click');
      setExpanded(false);
      toggle.focus();
    }
  });
}());
