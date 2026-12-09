import type { DigimonAttack, DigimonAttackId } from '../../Types'

export const DIGIMON_ATTACKS = {
  charge: {
    id: 'charge',
    name: 'Charge',
    type: 'fast',
    element: 'Null',
    damage: 5,
    cooldown: 1.5
  },
  'san-no-awa-fast': {
    id: 'san-no-awa-fast',
    name: 'San no Awa',
    type: 'fast',
    element: 'Water',
    damage: 5,
    cooldown: 1.8
  },
  'san-no-awa-charged': {
    id: 'san-no-awa-charged',
    name: 'San no Awa',
    type: 'charged',
    element: 'Water',
    damage: 30,
    cooldown: 7.5
  },
  'metal-drop': {
    id: 'metal-drop',
    name: 'Metal Drop',
    type: 'charged',
    element: 'Steel',
    damage: 60,
    cooldown: 12
  },
  dokutogetoge: {
    id: 'dokutogetoge',
    name: 'Dokutogetoge',
    type: 'charged',
    element: 'Plant',
    damage: 34,
    cooldown: 8
  },
  'tackle-fast': {
    id: 'tackle-fast',
    name: 'Tackle',
    type: 'fast',
    element: 'Null',
    damage: 5,
    cooldown: 1.6
  },
  'tackle-charged': {
    id: 'tackle-charged',
    name: 'Tackle',
    type: 'charged',
    element: 'Null',
    damage: 30,
    cooldown: 7
  },
  'hop-attack': {
    id: 'hop-attack',
    name: 'Hop Attack',
    type: 'charged',
    element: 'Null',
    damage: 30,
    cooldown: 7.5
  },
  'double-bobble': {
    id: 'double-bobble',
    name: 'Double Bobble',
    type: 'charged',
    element: 'Water',
    damage: 32,
    cooldown: 7.5
  },
  'hot-bite': {
    id: 'hot-bite',
    name: 'Hot Bite',
    type: 'charged',
    element: 'Fire',
    damage: 35,
    cooldown: 8
  },
  'hop-hip': {
    id: 'hop-hip',
    name: 'Hop Hip',
    type: 'charged',
    element: 'Null',
    damage: 32,
    cooldown: 7.5
  },
  awa: {
    id: 'awa',
    name: 'Awa',
    type: 'fast',
    element: 'Water',
    damage: 5,
    cooldown: 1.8
  },
  'poyoyon-tackle': {
    id: 'poyoyon-tackle',
    name: 'Poyoyon Tackle',
    type: 'charged',
    element: 'Null',
    damage: 34,
    cooldown: 8
  },
  pinecone: {
    id: 'pinecone',
    name: 'Pinecone',
    type: 'charged',
    element: 'Plant',
    damage: 34,
    cooldown: 8
  },
  'shinshukusei-no-aru-awa': {
    id: 'shinshukusei-no-aru-awa',
    name: 'Shinshukusei no aru Awa',
    type: 'charged',
    element: 'Water',
    damage: 34,
    cooldown: 8
  },
  'fox-tail': {
    id: 'fox-tail',
    name: 'Fox Tail',
    type: 'charged',
    element: 'Null',
    damage: 34,
    cooldown: 8
  },
  sesshouseki: {
    id: 'sesshouseki',
    name: 'Sesshouseki',
    type: 'charged',
    element: 'Dark',
    damage: 35,
    cooldown: 8.5
  },
  'pororo-breeze': {
    id: 'pororo-breeze',
    name: 'Pororo Breeze',
    type: 'charged',
    element: 'Wind',
    damage: 31,
    cooldown: 7.5
  },
  'kuuki-no-awa': {
    id: 'kuuki-no-awa',
    name: 'Kuuki no Awa',
    type: 'charged',
    element: 'Water',
    damage: 26,
    cooldown: 6.5
  },
  'shabon-no-awa': {
    id: 'shabon-no-awa',
    name: 'Shabon no Awa',
    type: 'charged',
    element: 'Water',
    damage: 30,
    cooldown: 7.5
  },
  'shabon-flower': {
    id: 'shabon-flower',
    name: 'Shabon Flower',
    type: 'charged',
    element: 'Water',
    damage: 32,
    cooldown: 7
  },
  'nenchakusei-no-awa': {
    id: 'nenchakusei-no-awa',
    name: 'Nenchakusei no Awa',
    type: 'charged',
    element: 'Water',
    damage: 28,
    cooldown: 7.5
  },
  kamitsuki: {
    id: 'kamitsuki',
    name: 'Kamitsuki',
    type: 'fast',
    element: 'Null',
    damage: 7,
    cooldown: 1.5
  },
  'smile-fang': {
    id: 'smile-fang',
    name: 'Smile Fang',
    type: 'charged',
    element: 'Null',
    damage: 32,
    cooldown: 7.5
  },
  'shock-shout': {
    id: 'shock-shout',
    name: 'Shock Shout',
    type: 'charged',
    element: 'Electricity',
    damage: 32,
    cooldown: 8
  },
  'paint-splash': {
    id: 'paint-splash',
    name: 'Paint Splash',
    type: 'fast',
    element: 'Dark',
    damage: 6,
    cooldown: 1.8
  },
  'rolling-black': {
    id: 'rolling-black',
    name: 'Rolling Black',
    type: 'charged',
    element: 'Dark',
    damage: 32,
    cooldown: 7.5
  }
} satisfies Record<DigimonAttackId, DigimonAttack>
