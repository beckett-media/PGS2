import { sortAlphaNum } from '../utils/sort';

export const initSetInputValues = {
  setMagDesc: '',
  setBookDesc: '',
  setWebDesc: '',
  setDefaultDesc: '',
  setGradedCardDesc: '',
  setFlags: '',
  setTypes: '',
  setManuf: '',
  setBrand: '',
  setMCBlurb: '',
  setReleaseDate: '',
  setBlurb: '',
  setType: '',
  setName: '',
};

export const columnHeaders = [
  'attributes',
  'baseItemId',
  'bookDescription',
  'cardNum',
  'cardSize',
  'cardSort',
  'character',
  'currentHighPrice',
  'currentLowPrice',
  'defaultDescription',
  'eBayCardDescription',
  'factor',
  'flags',
  'genre',
  'gradedCardDescription',
  'itemId',
  'legacyItemId',
  'magDescription',
  'percentage',
  'playerName',
  'prop',
  'publishedHighPrice',
  'publishedLowPrice',
  'runPrint',
  'serial',
  'setId',
  'setYear',
  'sports',
  'teamName',
  'webDescription',
  'weight',
];

export const columnHeaderOrders = [
  'cardNum',
  'defaultDescription',
  'magDescription',
  'bookDescription',
  'eBayCardDescription',
  'webDescription',
  'gradedCardDescription',
  'playerName',
  'teamName',
  'attributes',
  'type',
  'sports',
  'genre',
  'character',
  'flags',
  'runPrint',
  'serial',
  'currentLowPrice',
  'currentHighPrice',
  'publishedLowPrice',
  'publishedHighPrice',
  'percentage',
  'factor',
  'weight',
  'cardSize',
  'cardSort',
];

export const altColumnHeaderOrders = [
  'setName',
  'cardNum',
  'defaultDescription',
  'magDescription',
  'bookDescription',
  'eBayCardDescription',
  'webDescription',
  'gradedCardDescription',
  'playerName',
  'teamName',
  'attributes',
  'type',
  'sports',
  'genre',
  'character',
  'flags',
  'runPrint',
  'serial',
  'currentLowPrice',
  'currentHighPrice',
  'publishedLowPrice',
  'publishedHighPrice',
  'percentage',
  'factor',
  'weight',
  'cardSize',
  'cardSort',
];

export const hiddenHeaders = ['baseItemId', 'itemId', 'setId', 'legacyItemId'];

export const comparators = {
  cardNum: (valueA, valueB, nodeA, nodeB, isDescending) => {
    if (!valueA) return -1;
    if (!valueB) return 1;
    return -1 * sortAlphaNum(valueA, valueB);
  },
};

export const columnsToFilterBy = ['cardNum'];
