window.DarkSoulsArchive = window.DarkSoulsArchive || {};
window.DarkSoulsArchive.classes = window.DarkSoulsArchive.classes || {};
window.DarkSoulsArchive.classes.ds2 = {
  id: "ds2",
  title: "Dark Souls II",
  theme: "hud-ds2",
  note: "As classes começam com frascos de vida indicados abaixo. A dádiva inicial é escolhida separadamente.",
  attributes: [
    { key: "vigor", label: "Vigor" },
    { key: "endurance", label: "Resistência" },
    { key: "vitality", label: "Vitalidade" },
    { key: "attunement", label: "Sintonia" },
    { key: "strength", label: "Força" },
    { key: "dexterity", label: "Destreza" },
    { key: "adaptability", label: "Adaptabilidade" },
    { key: "intelligence", label: "Inteligência" },
    { key: "faith", label: "Fé" }
  ],
  classes: [
    {
      id: "warrior", name: "Guerreiro", level: 12,
      description: "Tem força e destreza altas, mas começa com uma espada fraca e um escudo simples.",
      stats: { vigor: 7, endurance: 6, vitality: 6, attunement: 5, strength: 15, dexterity: 11, adaptability: 5, intelligence: 5, faith: 5 },
      weapons: ["Espada Reta Quebrada"],
      shields: ["Parma de Ferro"],
      armor: ["Elmo Padrão", "Armadura de Couro Resistente", "Manoplas de Couro Resistente", "Botas de Couro Resistente"],
      items: ["Frasco de Vida ×10"]
    },
    {
      id: "knight", name: "Cavaleiro", level: 13,
      description: "Possui bastante vigor e armadura; começa sem escudo e depende das esquivas.",
      stats: { vigor: 12, endurance: 6, vitality: 7, attunement: 4, strength: 11, dexterity: 8, adaptability: 9, intelligence: 3, faith: 6 },
      weapons: ["Espada Larga"],
      shields: [],
      armor: ["Armadura Falconer", "Luvas Falconer", "Botas Falconer"],
      items: ["Frasco de Vida ×10"]
    },
    {
      id: "swordsman", name: "Espadachim", level: 12,
      description: "Começa com duas lâminas aprimoradas e a maior destreza inicial.",
      stats: { vigor: 4, endurance: 8, vitality: 4, attunement: 6, strength: 9, dexterity: 16, adaptability: 6, intelligence: 7, faith: 5 },
      weapons: ["Cimitarra +1", "Espada Curta +1"],
      shields: [],
      armor: ["Capuz de Andarilho", "Casaco de Andarilho", "Manchettes de Andarilho", "Botas de Andarilho"],
      items: ["Frasco de Vida ×10"]
    },
    {
      id: "bandit", name: "Bandido", level: 11,
      description: "Combina machado e arco, com vitalidade elevada e pouca adaptabilidade.",
      stats: { vigor: 9, endurance: 7, vitality: 11, attunement: 2, strength: 9, dexterity: 14, adaptability: 3, intelligence: 1, faith: 8 },
      weapons: ["Machado de Mão", "Arco Curto"],
      shields: [],
      armor: ["Elmo Espinhoso de Bandido", "Armadura de Bandido", "Manoplas de Bandido", "Botas de Bandido"],
      items: ["Flechas de Madeira ×20", "Frasco de Vida ×10"]
    },
    {
      id: "cleric", name: "Clérigo", level: 14,
      description: "Possui fé elevada e começa com um milagre de cura.",
      stats: { vigor: 10, endurance: 3, vitality: 8, attunement: 10, strength: 11, dexterity: 5, adaptability: 4, intelligence: 4, faith: 12 },
      weapons: ["Maça", "Sino Sagrado de Clérigo"],
      shields: [],
      armor: ["Robe de Arquidraco"],
      items: ["Milagre: Cura", "Frasco de Vida ×10"]
    },
    {
      id: "sorcerer", name: "Feiticeiro", level: 11,
      description: "Tem inteligência e sintonia elevadas para lançar feitiços à distância.",
      stats: { vigor: 5, endurance: 6, vitality: 5, attunement: 12, strength: 3, dexterity: 7, adaptability: 8, intelligence: 14, faith: 4 },
      weapons: ["Adaga", "Cajado de Feiticeiro"],
      shields: [],
      armor: ["Robe de Mago Hollow Negro", "Calças Importadas"],
      items: ["Feitiçaria: Flecha de Alma", "Frasco de Vida ×10"]
    },
    {
      id: "explorer", name: "Explorador", level: 10,
      description: "Começa com muitos recursos e alta adaptabilidade, mas poucas opções de combate.",
      stats: { vigor: 7, endurance: 6, vitality: 9, attunement: 7, strength: 6, dexterity: 6, adaptability: 12, intelligence: 5, faith: 5 },
      weapons: ["Adaga"],
      shields: [],
      armor: ["Chapéu de Mercador Viajante", "Casaco de Mercador Viajante", "Luvas de Mercador Viajante", "Botas de Mercador Viajante"],
      items: ["Anel de Quartzo Mágico", "Frasco de Vida ×20", "Urna de Feitiçaria ×8", "Gosma Aromática ×4", "Pedra Prisma ×5", "Moeda Enferrujada ×2", "Pó de Reparação", "Pedra de Pharros", "Virotes de Madeira ×20"]
    },
    {
      id: "deprived", name: "Desprovido", level: 1,
      description: "Começa no nível 1 com todos os atributos em 6 e sem equipamento.",
      stats: { vigor: 6, endurance: 6, vitality: 6, attunement: 6, strength: 6, dexterity: 6, adaptability: 6, intelligence: 6, faith: 6 },
      weapons: [],
      shields: [],
      armor: [],
      items: []
    }
  ]
};
