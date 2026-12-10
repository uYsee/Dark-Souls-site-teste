(function () {
  function renderAttributes(gameData, character) {
    var root = document.getElementById('attribute-panel');
    if (!root) return;

    root.innerHTML = '';
    gameData.attributes.forEach(function (attribute) {
      var row = document.createElement('div');
      row.className = 'attribute-row';
      var label = document.createElement('dt');
      label.textContent = attribute.label;
      var value = document.createElement('dd');
      value.textContent = character.stats[attribute.key];
      row.appendChild(label);
      row.appendChild(value);
      root.appendChild(row);
    });
  }

  window.DarkSoulsArchive = window.DarkSoulsArchive || {};
  window.DarkSoulsArchive.renderAttributes = renderAttributes;
}());
