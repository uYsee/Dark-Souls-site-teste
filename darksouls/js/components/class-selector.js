(function () {
  function renderClasses(gameData, selectedId) {
    var root = document.getElementById('class-selector');
    if (!root) return selectedId;

    root.innerHTML = '';
    var selectedClass = gameData.classes.find(function (item) { return item.id === selectedId; }) || gameData.classes[0];

    gameData.classes.forEach(function (item) {
      var button = document.createElement('button');
      button.className = 'class-option' + (item.id === selectedClass.id ? ' is-active' : '');
      button.type = 'button';
      button.textContent = item.name;
      button.setAttribute('aria-pressed', item.id === selectedClass.id ? 'true' : 'false');
      button.addEventListener('click', function () {
        Array.prototype.forEach.call(root.querySelectorAll('.class-option'), function (option) {
          option.classList.remove('is-active');
          option.setAttribute('aria-pressed', 'false');
        });
        button.classList.add('is-active');
        button.setAttribute('aria-pressed', 'true');
        var params = new URLSearchParams(window.location.search);
        params.set('class', item.id);
        window.history.replaceState(null, '', window.location.pathname + '?' + params.toString());
        window.dispatchEvent(new CustomEvent('archive:classchange', { detail: item }));
      });
      root.appendChild(button);
    });

    return selectedClass.id;
  }

  window.DarkSoulsArchive = window.DarkSoulsArchive || {};
  window.DarkSoulsArchive.renderClassSelector = renderClasses;
}());
