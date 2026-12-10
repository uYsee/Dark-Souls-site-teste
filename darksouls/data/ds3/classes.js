window.DarkSoulsArchive = window.DarkSoulsArchive || {};
window.DarkSoulsArchive.classes = window.DarkSoulsArchive.classes || {};
window.DarkSoulsArchive.classes.ds3 = {
  id: "ds3",
  title: "Dark Souls III",
  theme: "hud-ds3",
  note: "A Dádiva Funerária é uma escolha independente da classe.",
  attributes: [
    { key: "vigor", label: "Vigor" },
    { key: "attunement", label: "Sintonia" },
    { key: "endurance", label: "Resistência" },
    { key: "vitality", label: "Vitalidade" },
    { key: "strength", label: "Força" },
    { key: "dexterity", label: "Destreza" },
    { key: "intelligence", label: "Inteligência" },
    { key: "faith", label: "Fé" },
    { key: "luck", label: "Sorte" }
  ],
  classes: [
    {
      id: "knight", name: "Cavaleiro", level: 9,
      description: "Uma escolha equilibrada, com boa defesa e atributos sólidos para combate corpo a corpo.",
      stats: { vigor: 12, attunement: 10, endurance: 11, vitality: 15, strength: 13, dexterity: 12, intelligence: 9, faith: 9, luck: 7 },
      weapons: ["Espada Longa"],
      shields: ["Escudo de Cavaleiro"],
      armor: ["Elmo de Cavaleiro", "Armadura de Cavaleiro", "Manoplas de Cavaleiro", "Perneiras de Cavaleiro"],
      items: []
    },
    {
      id: "mercenary", name: "Mercenário", level: 8,
      description: "Especialista em destreza, luta com lâminas duplas e ataques rápidos.",
      stats: { vigor: 11, attunement: 12, endurance: 11, vitality: 10, strength: 10, dexterity: 16, intelligence: 10, faith: 8, luck: 9 },
      weapons: ["Lâminas Duplas de Mercenário"],
      shields: ["Escudo de Madeira"],
      armor: ["Elmo de Mercenário", "Armadura de Mercenário", "Calças de Mercenário"],
      items: []
    },
    {
      id: "warrior", name: "Guerreiro", level: 7,
      description: "Começa com força e vigor elevados, ideal para golpes pesados.",
      stats: { vigor: 14, attunement: 6, endurance: 12, vitality: 11, strength: 16, dexterity: 9, intelligence: 8, faith: 9, luck: 11 },
      weapons: ["Machado de Batalha"],
      shields: ["Escudo Redondo"],
      armor: ["Elmo do Norte", "Armadura do Norte", "Luvas do Norte", "Calças do Norte"],
      items: []
    },
    {
      id: "herald", name: "Arauto", level: 9,
      description: "Combina lança, escudo e um milagre básico de cura.",
      stats: { vigor: 12, attunement: 10, endurance: 9, vitality: 12, strength: 12, dexterity: 11, intelligence: 8, faith: 13, luck: 11 },
      weapons: ["Lança", "Talismã"],
      shields: ["Escudo de Pipa"],
      armor: ["Elmo de Arauto", "Armadura de Arauto", "Luvas de Arauto", "Calças de Arauto"],
      items: ["Milagre: Auxílio de Cura"]
    },
    {
      id: "thief", name: "Ladrão", level: 5,
      description: "Ágil e habilidoso, combina adaga e arco para controlar a distância.",
      stats: { vigor: 10, attunement: 11, endurance: 10, vitality: 9, strength: 9, dexterity: 13, intelligence: 10, faith: 8, luck: 14 },
      weapons: ["Faca de Bandido", "Arco Curto"],
      shields: ["Escudo Redondo de Ferro"],
      armor: ["Máscara de Ladrão", "Armadura de Desertor", "Calças de Desertor"],
      items: ["Flechas Padrão"]
    },
    {
      id: "assassin", name: "Assassino", level: 10,
      description: "Especializado em destreza e estocadas; começa com a magia Spook.",
      stats: { vigor: 10, attunement: 14, endurance: 11, vitality: 10, strength: 10, dexterity: 14, intelligence: 11, faith: 9, luck: 10 },
      weapons: ["Estoc", "Cajado de Feiticeiro"],
      shields: ["Escudo Alvo"],
      armor: ["Capuz de Assassino", "Armadura de Assassino", "Luvas de Assassino", "Calças de Assassino"],
      items: ["Feitiçaria: Sopro"]
    },
    {
      id: "sorcerer", name: "Feiticeiro", level: 6,
      description: "Começa com inteligência e sintonia altas, além de dois feitiços de alma.",
      stats: { vigor: 9, attunement: 16, endurance: 9, vitality: 7, strength: 7, dexterity: 12, intelligence: 16, faith: 7, luck: 12 },
      weapons: ["Quebra-Cotas", "Cajado de Feiticeiro"],
      shields: ["Escudo de Couro"],
      armor: ["Capuz de Feiticeiro", "Robe de Feiticeiro", "Luvas de Feiticeiro", "Calças de Feiticeiro"],
      items: ["Anel do Jovem Dragão", "Feitiçaria: Flecha de Alma", "Feitiçaria: Flecha Pesada de Alma"]
    },
    {
      id: "pyromancer", name: "Piromante", level: 8,
      description: "Equilibra inteligência e fé para lançar piromancias e lutar de perto.",
      stats: { vigor: 11, attunement: 12, endurance: 10, vitality: 8, strength: 12, dexterity: 9, intelligence: 14, faith: 14, luck: 7 },
      weapons: ["Machado de Mão", "Chama de Piromancia"],
      shields: ["Escudo Redondo de Caduceu"],
      armor: ["Coroa de Piromante", "Traje de Piromante", "Envoltórios de Piromante", "Calças de Piromante"],
      items: ["Anel do Grande Pântano", "Piromancia: Bola de Fogo"]
    },
    {
      id: "cleric", name: "Clérigo", level: 7,
      description: "Possui fé elevada e começa com milagres de cura e repulsão.",
      stats: { vigor: 10, attunement: 14, endurance: 9, vitality: 7, strength: 12, dexterity: 8, intelligence: 7, faith: 16, luck: 13 },
      weapons: ["Maça", "Sino Sagrado de Clérigo"],
      shields: ["Escudo de Madeira Azul"],
      armor: ["Robe Azul de Clérigo", "Luvas de Clérigo", "Calças de Clérigo"],
      items: ["Milagre: Cura", "Milagre: Força"]
    },
    {
      id: "deprived", name: "Desprovido", level: 1,
      description: "Começa no nível 1 com atributos iguais e equipamento mínimo.",
      stats: { vigor: 10, attunement: 10, endurance: 10, vitality: 10, strength: 10, dexterity: 10, intelligence: 10, faith: 10, luck: 10 },
      weapons: ["Clava"],
      shields: ["Escudo de Tábuas"],
      armor: ["Tanga"],
      items: []
    }
  ]
};
