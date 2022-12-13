import { sortAlphaNum } from '../utils/sort';
import { toTitleCase } from '../utils/string';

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
  'setName',
];

export const playerNameColumnIndex = columnHeaders.indexOf('playerName');
export const teamNameColumnIndex = columnHeaders.indexOf('teamName');
export const itemIdIndex = columnHeaders.indexOf('itemId');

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

export const mathSupportHeaders = [
  'currentLowPrice',
  'currentHighPrice',
  'publishedLowPrice',
  'publishedHighPrice',
  // 'percentage',
  // 'factor',
];

export const comparators = {
  cardNum: (valueA, valueB, nodeA, nodeB, isDescending) => {
    if (!valueA) return -1;
    if (!valueB) return 1;
    return -1 * sortAlphaNum(valueA, valueB);
  },
  setName: (valueA, valueB, nodeA, nodeB, isDescending) => {
    if (!valueA) return -1;
    if (!valueB) return 1;
    return valueA.trim().toLowerCase().localeCompare(valueB.trim().toLowerCase());
  },
};

export const editableFuncs = {
  percentage: (params) => {
    return !params.data.factor ? false : true;
  },
  playerName: () => false,
  teamName: () => false,
};

export const columnsToFilterBy = ['cardNum'];

export const staticGroups = [
  {
    name: 'attributes',
    groupTypeId: 17,
  },
  {
    name: 'brands',
    groupTypeId: 32,
  },
  {
    name: 'cardSize',
    groupTypeId: 45,
  },
  {
    name: 'character',
    groupTypeId: 49,
  },
  {
    name: 'flags',
    groupTypeId: 35,
  },
  {
    name: 'genre',
    groupTypeId: 47,
  },
  {
    name: 'manufacturer',
    groupTypeId: 31,
  },
  {
    name: 'prop',
    groupTypeId: 48,
  },
  {
    name: 'sports',
    groupTypeId: 29,
  },
  {
    name: 'type',
    groupTypeId: 50,
  },
];
export const defaultHeadersToHide = ['baseItemId', 'itemId', 'setId', 'legacyItemId', 'prop', 'setYear', 'setName'];
export const altDefaultHeadersToHide = ['baseItemId', 'itemId', 'setId', 'legacyItemId', 'prop'];
export const hideSelectOptions = columnHeaders
  .filter((h) => defaultHeadersToHide.indexOf(h) === -1)
  .map((h) => ({ value: h, label: toTitleCase(h) }));

export const getSavedHideOptions = () => {
  let savedHeaders = localStorage.getItem('pricing-grid-hidden-headers');

  if (savedHeaders) {
    savedHeaders = JSON.parse(savedHeaders);
  } else {
    savedHeaders = [];
  }

  return savedHeaders.map((h) => ({ value: h, label: toTitleCase(h) }));
};

export const saveHideOptions = (options) => {
  localStorage.setItem('pricing-grid-hidden-headers', JSON.stringify(options.map((opt) => opt.value)));
  localStorage.getItem('pricing-grid-hidden-headers');
};
