(function () {
  function renderEquipment(character) {
    var root = document.getElementById('equipment-panel');
    if (!root) return;

    var groups = [
      { title: 'Armas e catalisadores', items: character.weapons },
      { title: 'Escudos', items: character.shields },
      { title: 'Armadura', items: character.armor },
      { title: 'Itens e magias', items: character.items }
    ];

    root.innerHTML = '';
    groups.forEach(function (group) {
      var section = document.createElement('section');
      section.className = 'equipment-group';
      var heading = document.createElement('h3');
      heading.textContent = group.title;
      section.appendChild(heading);

      var list = document.createElement('ul');
      if (group.items.length) {
        group.items.forEach(function (item) {
          var entry = document.createElement('li');
          entry.textContent = item;
          list.appendChild(entry);
        });
      } else {
        var empty = document.createElement('li');
        empty.className = 'empty-equipment';
        empty.textContent = 'Nenhum item inicial nesta categoria';
        list.appendChild(empty);
      }

      section.appendChild(list);
      root.appendChild(section);
    });
  }

  window.DarkSoulsArchive = window.DarkSoulsArchive || {};
  window.DarkSoulsArchive.renderEquipment = renderEquipment;
}());
