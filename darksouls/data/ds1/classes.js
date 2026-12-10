window.DarkSoulsArchive = window.DarkSoulsArchive || {};
window.DarkSoulsArchive.classes = window.DarkSoulsArchive.classes || {};
window.DarkSoulsArchive.classes.ds1 = {
  id: "ds1",
  title: "Dark Souls I",
  theme: "hud-ds1",
  note: "A dádiva inicial é escolhida separadamente da classe. O Ladrão já começa com a Chave Mestra.",
  attributes: [
    { key: "vitality", label: "Vitalidade" },
    { key: "attunement", label: "Sintonia" },
    { key: "endurance", label: "Resistência" },
    { key: "strength", label: "Força" },
    { key: "dexterity", label: "Destreza" },
    { key: "resistance", label: "Resistência a efeitos" },
    { key: "intelligence", label: "Inteligência" },
    { key: "faith", label: "Fé" },
    { key: "humanity", label: "Humanidade inicial" }
  ],
  classes: [
    {
      id: "warrior", name: "Guerreiro", level: 4,
      description: "Combatente versátil, com atributos equilibrados para armas corpo a corpo.",
      stats: { vitality: 11, attunement: 8, endurance: 12, strength: 13, dexterity: 13, resistance: 11, intelligence: 9, faith: 9, humanity: 0 },
      weapons: ["Espada Longa"],
      shields: ["Escudo Aquecedor"],
      armor: ["Armadura de Couro Resistente", "Manoplas de Couro Resistente", "Botas de Couro Resistente"],
      items: []
    },
    {
      id: "knight", name: "Cavaleiro", level: 5,
      description: "Começa protegido por uma armadura robusta e favorece um estilo firme e defensivo.",
      stats: { vitality: 14, attunement: 10, endurance: 10, strength: 11, dexterity: 11, resistance: 10, intelligence: 9, faith: 11, humanity: 0 },
      weapons: ["Espada Larga"],
      shields: ["Escudo Torre de Pipa"],
      armor: ["Elmo de Cavaleiro", "Armadura de Cavaleiro", "Manoplas de Cavaleiro", "Perneiras de Cavaleiro"],
      items: []
    },
    {
      id: "wanderer", name: "Andarilho", level: 3,
      description: "Ágil e habilidoso, combina esquivas rápidas com ataques de destreza.",
      stats: { vitality: 10, attunement: 11, endurance: 10, strength: 10, dexterity: 14, resistance: 12, intelligence: 11, faith: 8, humanity: 0 },
      weapons: ["Cimitarra"],
      shields: ["Escudo de Couro"],
      armor: ["Capuz de Andarilho", "Casaco de Andarilho", "Manchettes de Andarilho", "Botas de Andarilho"],
      items: []
    },
    {
      id: "thief", name: "Ladrão", level: 5,
      description: "Especialista em destreza e golpes críticos; começa com a Chave Mestra.",
      stats: { vitality: 9, attunement: 11, endurance: 9, strength: 9, dexterity: 15, resistance: 10, intelligence: 12, faith: 11, humanity: 0 },
      weapons: ["Faca de Bandido"],
      shields: ["Escudo Alvo"],
      armor: ["Capuz de Couro Negro", "Armadura de Couro Negro", "Luvas de Couro Negro", "Botas de Couro Negro"],
      items: ["Chave Mestra"]
    },
    {
      id: "bandit", name: "Bandido", level: 4,
      description: "Forte e resistente, começa com um machado potente para combates próximos.",
      stats: { vitality: 12, attunement: 8, endurance: 14, strength: 14, dexterity: 9, resistance: 11, intelligence: 8, faith: 10, humanity: 0 },
      weapons: ["Machado de Batalha"],
      shields: ["Escudo de Aranha"],
      armor: ["Capuz de Brigand", "Armadura de Brigand", "Manoplas de Brigand", "Calças de Brigand"],
      items: []
    },
    {
      id: "hunter", name: "Caçador", level: 4,
      description: "Alterna entre combate corpo a corpo e ataques à distância com arco.",
      stats: { vitality: 11, attunement: 9, endurance: 11, strength: 12, dexterity: 14, resistance: 11, intelligence: 9, faith: 9, humanity: 0 },
      weapons: ["Espada Curta", "Arco Curto", "Flechas Padrão ×30"],
      shields: ["Escudo Grande de Couro"],
      armor: ["Armadura de Couro", "Luvas de Couro", "Botas de Couro"],
      items: []
    },
    {
      id: "sorcerer", name: "Feiticeiro", level: 3,
      description: "Começa com inteligência elevada e uma feitiçaria para atacar de longe.",
      stats: { vitality: 8, attunement: 15, endurance: 8, strength: 9, dexterity: 11, resistance: 8, intelligence: 15, faith: 8, humanity: 0 },
      weapons: ["Adaga", "Catalisador de Feiticeiro"],
      shields: ["Escudo Pequeno de Couro"],
      armor: ["Capuz de Feiticeiro", "Armadura de Feiticeiro", "Luvas de Feiticeiro", "Calças de Feiticeiro"],
      items: ["Feitiçaria: Flecha de Alma"]
    },
    {
      id: "pyromancer", name: "Piromante", level: 1,
      description: "Começa no nível 1 e combina ataques físicos com piromancia.",
      stats: { vitality: 10, attunement: 12, endurance: 11, strength: 12, dexterity: 9, resistance: 12, intelligence: 10, faith: 8, humanity: 0 },
      weapons: ["Machado de Mão", "Chama de Piromancia"],
      shields: ["Escudo Redondo Rachado"],
      armor: ["Capuz de Pano Esfarrapado", "Robe de Pano Esfarrapado", "Manchettes de Pano Esfarrapado", "Botas Pesadas"],
      items: ["Piromancia: Bola de Fogo"]
    },
    {
      id: "cleric", name: "Clérigo", level: 2,
      description: "Usa milagres de cura e uma maça para se defender de perto.",
      stats: { vitality: 11, attunement: 11, endurance: 9, strength: 12, dexterity: 8, resistance: 11, intelligence: 8, faith: 14, humanity: 0 },
      weapons: ["Maça", "Talismã de Lona"],
      shields: ["Escudo Leste-Oeste"],
      armor: ["Robe Sagrada", "Luvas de Viajante", "Calças Sagradas"],
      items: ["Milagre: Cura"]
    },
    {
      id: "deprived", name: "Desprovido", level: 6,
      description: "Começa sem armadura, com atributos uniformes e equipamento mínimo.",
      stats: { vitality: 11, attunement: 11, endurance: 11, strength: 11, dexterity: 11, resistance: 11, intelligence: 11, faith: 11, humanity: 0 },
      weapons: ["Clava"],
      shields: ["Escudo de Tábuas"],
      armor: [],
      items: []
    }
  ]
};
