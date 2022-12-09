export const VALIDATION_STATUSES = {
  validated: '1',
  devalidated: '2',
  unseen: '3',
  autovalidated: '4',
  corrected: '5',
};

export const EBAY_COL = {
  ebayID: '0',
  auctionTitle: '1',
  beckettDescription: '2',
  brand: '3',
  dateSold: '4',
  ebayURL: '5',
  grade: '6',
  gradedBy: '7',
  itemID: '8',
  modelScore: '9',
  playerName: '10',
  setName: '11',
  setYear: '12',
  sport: '13',
  validated: '14',
  loPrice: '15',
  hiPrice: '16',
  defaultDescription: '17',
  salePrice: '18',
  bidCount: '19',
  shipPrice: '20',
  cardNumber: '21',
};

export const CATEGORIES = [
  {
    name: 'Australian Rules FB',
    id: 687027,
  },
  {
    name: 'Baseball',
    id: 185223,
  },
  {
    name: 'Basketball',
    id: 185226,
  },
  {
    name: 'Boxing',
    id: 367265,
  },
  {
    name: 'Cricket',
    id: 681113,
  },
  {
    name: 'Figurines',
    id: 366837,
  },
  {
    name: 'Football',
    id: 185224,
  },
  {
    name: 'Funko',
    id: 687030,
  },
  {
    name: 'Golf',
    id: 186451,
  },
  {
    name: 'Hockey',
    id: 185225,
  },
  {
    name: 'MiscSports',
    id: 485146,
  },
  {
    name: 'MMA',
    id: 475770,
  },
  {
    name: 'Multisport',
    id: 367307,
  },
  {
    name: 'Non-Sports',
    id: 468286,
  },
  {
    name: 'Pokemon',
    id: 477173,
  },
  {
    name: 'Racing',
    id: 186450,
  },
  {
    name: 'Rugby',
    id: 681114,
  },
  {
    name: 'Soccer',
    id: 364957,
  },
  {
    name: 'Tennis',
    id: 364955,
  },
  {
    name: 'Wrestling',
    id: 364956,
  },
];

export const GRADERS_LIST = ['PSA', 'CSG', 'BGS', 'SGC', 'raw'];

export const GRADES_LIST = [
  '10',
  '9.5',
  '9',
  '8.5',
  '8',
  '7.5',
  '6',
  '6.5',
  '5',
  '5.5',
  '5',
  '4.5',
  '4',
  '3.5',
  '3',
  '2.5',
  '2',
  '1.5',
  '1',
  'raw',
];

export const NUM_PARSER_RESULTS = 200;
export const SPORTS = [
  'Australian Rules FB',
  'Baseball',
  'Basketball',
  'Boxing',
  'Cricket',
  'Football',
  'Golf',
  'Hockey',
  'MiscSports',
  'MMA',
  'Multisport',
  'Racing',
  'Rugby',
  'Soccer',
  'Tennis',
  'Wrestling',
];

export const LIMITED_SPORTS = ['Baseball', 'Basketball', 'Football'];

export const SPORT_CATEGORIES = CATEGORIES.filter((category) => SPORTS.includes(category.name));
export const LIMITED_SPORT_CATEGORIES = CATEGORIES.filter((category) => LIMITED_SPORTS.includes(category.name));
