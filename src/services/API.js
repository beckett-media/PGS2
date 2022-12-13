import { VALIDATION_STATUSES } from '../utils/constants';

const BEARER_TOKEN = process.env.REACT_APP_PGS_BEARER_TOKEN;
const CORS_PROXY = process.env.REACT_APP_CORS_PROXY
  ? process.env.REACT_APP_CORS_PROXY
  : 'https://cors-pgs.herokuapp.com/';
const FOUNDRY_DOMAIN = 'https://beckett.palantirfoundry.com';

// authentication constants
export const AUTH_PROVIDER = `${FOUNDRY_DOMAIN}/multipass/api/oauth2`;
export const TOKEN_ENDPOINT = `${AUTH_PROVIDER}/token`;
export const AUTH_ENDPOINT = `${AUTH_PROVIDER}/authorize`;
export const REDIRECT_URI = process.env.REACT_APP_REDIRECT_URI
  ? process.env.REACT_APP_REDIRECT_URI
  : 'http://localhost:3000/';
export const APP_CLIENT_ID = process.env.REACT_APP_CLIENT_ID
  ? process.env.REACT_APP_CLIENT_ID
  : '94d50bb47fb823de593e09fed74cb340';
export const PERMISSIONS = [
  'api:read-data',
  'api:write-data',
  'function-executor:execute-function',
  'function-registry:read-function',
  'artifacts:read-artifact',
  'offline_access',
];

// multipass user endpoint
const USER_ENDPOINT = `${CORS_PROXY}${FOUNDRY_DOMAIN}/multipass/api/me`;

// foundry ontology api constants
const ONTOLOGY_RID = 'ri.ontology.main.ontology.b034a691-27e9-4959-9bcc-bc99b1552c97';
const ONTOLOGY_API_URL = `${CORS_PROXY}${FOUNDRY_DOMAIN}/api/v1/ontologies/${ONTOLOGY_RID}`;
const ONTOLOGY_ENDPOINTS = {
  getItemsBase: '/objects/RegularItemsBase',
  getViewMainTable: '/objects/RegularViewMainTable',
  getItemsSportsCard: '/objects/RegularItemsSportsCard',
  importItems: '/actions/import-card-string/apply',
  importSixItems: '/actions/import-three-cards/apply',
  addPlayer: '/actions/add-player/apply',
  addTeam: '/actions/add-team/apply',
  addStaticGroups: '/actions/add-static-groups/apply',
  editItemInfo: '/actions/new-action-77205db3-2827-bee7-b99d-1d8abf5bda6e/apply',
  addItemToPPM: '/actions/new-action-8034d9c9-e20e-d234-c983-bc93978e8b2f/apply',
  addPlayersAndTeams: '/actions/addplayersandteam/apply',
  getItemsSet: '/objects/RegularItemsSet',
  getSetTypesInfo: '/objects/RegularSetTypesInfo',
  getPricesRaw: '/objects/RegularPricesRaw',
  getPricesRawCoin: '/objects/RegularPricesRawCoin',
  getAllEbayLinks: '/objects/EbayParserSuggestedEbayLinks',
  getManuallyValidatedEbayLinks: `/objects/EbayParserSuggestedEbayLinks?p.validated.eq=${VALIDATION_STATUSES.validated}`,
  getAllValidatedEbayLinks: `/objects/EbayParserSuggestedEbayLinks?p.validated.eq=${VALIDATION_STATUSES.autovalidated}&p.validated.eq=${VALIDATION_STATUSES.validated}`,
  getUnseenEbayLinks: `/objects/EbayParserSuggestedEbayLinks?p.validated.eq=${VALIDATION_STATUSES.unseen}`,
  getDeValidatedEbayLinks: `/objects/EbayParserSuggestedEbayLinks?p.validated.eq=${VALIDATION_STATUSES.devalidated}`,
  changeEbayLinkValidationStatus: '/actions/validate-ebay-link/apply',
  changeEbayLink: '/actions/ebay-update/apply',
  handleChangePricePercentageMatrix: '/actions/new-action-7a47f7b3-2ede-d01f-18da-6973ec68d787/apply',
  handlePPMPricingChangePricesRaw: '/actions/new-action-c3831497-d5c9-5942-4c56-952c71847176/apply',
  handlePPMPricingChangeViewMainTable: '/actions/new-action-7861dec3-625b-e2ad-e2a6-eccf739d3932/apply',
  updateEbaySale: '/actions/update-sale-ebay/apply',
  editSetInfo: '/actions/edit-set-info/apply',
  editItemInfoStrings: '/actions/handle-change-row-strings/apply',
  deleteAllItems: '/actions/delete-all-items/apply',
};

// foundry executor function api constants
const EXEC_API_URL = `${CORS_PROXY}${FOUNDRY_DOMAIN}/function-executor/api/functions`;
const EXEC_FUNCS = {
  getTeamsBasedOnTeamName: {
    functionRID: 'ri.function-registry.main.function.23d256ec-d5d7-4239-a6d6-cdd2123bc4b6',
    version: '4.2.4',
  },
  getPlayersBasedOnPlayerName: {
    functionRID: 'ri.function-registry.main.function.a2895049-7f8f-4026-aa34-4b803eb0923f',
    version: '4.2.4',
  },
  getPlayersBasedOnTeamName: {
    functionRID: 'ri.function-registry.main.function.e60387c7-d2bf-47dd-9eee-c434621cd23a',
    version: '4.2.3',
  },
  getTeamsBasedOnPlayerName: {
    functionRID: 'ri.function-registry.main.function.f8466857-1969-4c5f-8630-095bc78234fd',
    version: '4.2.3',
  },
  getItemsFromSetSearch: {
    functionRID: 'ri.function-registry.main.function.94e33555-e279-4b5b-9ad4-69d0051d3e65',
    version: '4.10.3',
  },
  getSetInfo: {
    functionRID: 'ri.function-registry.main.function.4193935e-a63e-4f79-a6b6-246192f0b75e',
    version: '4.9.5',
  },
  getStaticGroups: {
    functionRID: 'ri.function-registry.main.function.0a0cd42c-39b8-4568-859b-6f793fbe72d0',
    version: '4.3.5',
  },
  getSets: {
    functionRID: 'ri.function-registry.main.function.8b5e5d85-96c9-4b0b-a6ee-09d35610f534',
    version: '4.9.6',
  },
  getEbayLinksForItem: {
    functionRID: 'ri.function-registry.main.function.0518763b-1abf-4604-9246-c254fad1cb3b',
    version: '3.0.0',
  },
  getValidatedEbayLinksForItem: {
    functionRID: 'ri.function-registry.main.function.b671d045-3e99-49a9-9440-bfee9875b09f',
    version: '3.0.0',
  },
  getUnseenEbayLinksForItem: {
    functionRID: 'ri.function-registry.main.function.91f49877-ef9f-4f59-98ef-3bac098af3ab',
    version: '3.0.0',
  },
  getMergedEbayLinksForItem: {
    functionRID: 'ri.function-registry.main.function.104ef7f3-d2fa-48e8-b20b-5a71c7cfec1c',
    version: '3.5.0',
  },
  getBatchEbayLinksForItems: {
    functionRID: 'ri.function-registry.main.function.ccd677c5-c997-4d4b-8c79-6f348dc1e9a0',
    version: '3.0.0',
  },
  getBatchValidatedEbayLinksForItems: {
    functionRID: 'ri.function-registry.main.function.e6cd7afb-1811-4ec9-aa85-ba17fe6057d5',
    version: '3.0.0',
  },
  getBatchUnseenEbayLinksForItems: {
    functionRID: 'ri.function-registry.main.function.22de3032-2bcc-410a-8c93-0a7c22fe40f3',
    version: '3.0.0',
  },
  getBatchMergedEbayLinksForItems: {
    functionRID: 'ri.function-registry.main.function.bdfff102-15da-4430-817b-2d5c5461b549',
    version: '3.5.0',
  },
  getAlternateEbayLinks: {
    functionRID: 'ri.function-registry.main.function.75db1b43-3153-4778-84c1-8d28320182f3',
    version: '3.4.6',
  },
  intersectionSearch: {
    functionRID: 'ri.function-registry.main.function.a4241607-4741-4f02-96e5-5ea2c8320fe8',
    version: '4.14.1',
  },
  getPricePlayerPercentageMatrix: {
    functionRID: 'ri.function-registry.main.function.caedfa46-42cd-4d94-b024-9f11e677bca6',
    version: '4.6.2',
  },
  getItemsBaseFromPPM: {
    functionRID: 'ri.function-registry.main.function.f96be597-b48a-465f-86e6-237130637b6d',
    version: '4.15.1',
  },
  getPricesCurrentBaseWithItemsBase: {
    functionRID: 'ri.function-registry.main.function.2073cd8e-7004-4e4f-94c6-a5d90155a711',
    version: '4.15.1',
  },
  getPricesRawWithPricesBase: {
    functionRID: 'ri.function-registry.main.function.54d558e6-d483-4f32-b6dd-d4924a6200c6',
    version: '4.15.1',
  },
  getUnseenEbayLinksQuery: {
    functionRID: 'ri.function-registry.main.function.9fb192ef-b9f1-4330-bd2f-619b96c4b454',
    version: '3.5.4',
  },
  alternateRecordSearch: {
    functionRID: 'ri.function-registry.main.function.37cd5e20-a38d-40ec-8641-ef227eca1a2b',
    version: '3.4.8',
  },
  pprGetTotalSets: {
    functionRID: 'ri.function-registry.main.function.3523ef68-b1c8-4819-8b3c-dae32e6b7e8a',
    version: '0.8.0',
  },
  pprGetPlayersPerSets: {
    functionRID: 'ri.function-registry.main.function.674e5b9b-91ef-4c18-b3f8-b4ee71ed524f',
    version: '0.8.0',
  },
  pprGetPricePlayerPercentageMatrix: {
    functionRID: 'ri.function-registry.main.function.1801e52a-e0be-44be-95cc-991ebc781947',
    version: '0.8.0',
  },
  playerMatch: {
    functionRID: 'ri.function-registry.main.function.d5f7db15-a9e0-4b4c-9b5c-089ab14fd8ec',
    version: '4.13.10',
  },
  getPricesRawBaseWithItemsBase: {
    functionRID: 'ri.function-registry.main.function.928cd1b2-7c43-4a06-93ee-90b31ed0b3db',
    version: '4.19.0',
  },
};

// Foundry API call
const foundryApiCall = async (oauthToken, url, method, pageToken, body, tried = false) => {
  let currentTime = new Date().getTime();
  // check if oauth token is expired
  if (oauthToken && oauthToken.getAuthTokens().expires_at <= currentTime && tried === false) {
    // refresh token
    return await oauthToken.fetchToken(oauthToken.getAuthTokens().refresh_token, true).then(async (newAuth) => {
      // retry with fresh token
      return await foundryApiCall(oauthToken, url, method, pageToken, body, true);
    });
  } else {
    return fetch(url + (pageToken ? `?pageToken=${pageToken}` : ''), {
      method: method,
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${BEARER_TOKEN ? BEARER_TOKEN : oauthToken.getAuthTokens().access_token}`,
      },
      body: body,
    }).then(async (response) => {
      // good response
      if (response.ok) {
        return response.json();
      } else {
        // unauthorized error response
        if (response.status === 401) {
          // try refresh
          if (tried === false) {
            // refresh token
            return await oauthToken.fetchToken(oauthToken.getAuthTokens().refresh_token, true).then(async (newAuth) => {
              // retry with fresh token
              return await foundryApiCall(oauthToken, url, method, pageToken, body, true);
            });
          } else {
            // if refresh fails, reauthorize
            oauthToken.authorize();
          }
        }
        throw new Error(response.statusText);
      }
    });
  }
};

// Ontology API call
const ontologyCall = (oauthToken, endpoint, method, pageToken, body = null) => {
  let url = ONTOLOGY_API_URL + endpoint;
  return foundryApiCall(oauthToken, url, method, pageToken, body);
};

// Executor Function API call
const executorCall = (oauthToken, functionRID, version, pageToken, body = null) => {
  let url = `${EXEC_API_URL}/${functionRID}/versions/${version}/executeUntyped`;
  return foundryApiCall(oauthToken, url, 'POST', pageToken, body);
};

// User info endpoint API call
export const getUserInfo = async (oauthToken) => {
  return await foundryApiCall(oauthToken, USER_ENDPOINT, 'GET');
};

// TODO: there is a lot of repetitive code doing the functions this way, it can be abstracted if we refactor this
// TODO: standardize on await or callback
// getter API calls
export const getItemsBase = async (oauthToken, pageToken = null) => {
  return await ontologyCall(oauthToken, ONTOLOGY_ENDPOINTS.getItemsBase, 'GET', pageToken);
};
export const getViewMainTable = async (oauthToken, pageToken = null) => {
  return await ontologyCall(oauthToken, ONTOLOGY_ENDPOINTS.getViewMainTable, 'GET', pageToken);
};
export const getItemsSportsCard = async (oauthToken, pageToken = null) => {
  return await ontologyCall(oauthToken, ONTOLOGY_ENDPOINTS.getItemsSportsCard, 'GET', pageToken);
};
export const getItemsSet = async (oauthToken, pageToken = null) => {
  return await ontologyCall(oauthToken, ONTOLOGY_ENDPOINTS.getItemsSet, 'GET', pageToken);
};
export const getSetTypesInfo = async (oauthToken, pageToken = null) => {
  return await ontologyCall(oauthToken, ONTOLOGY_ENDPOINTS.getSetTypesInfo, 'GET', pageToken);
};
export const getPricesRaw = async (oauthToken, pageToken = null) => {
  return await ontologyCall(oauthToken, ONTOLOGY_ENDPOINTS.getPricesRaw, 'GET', pageToken);
};
export const getPricesRawCoin = async (oauthToken, pageToken = null) => {
  return await ontologyCall(oauthToken, ONTOLOGY_ENDPOINTS.getPricesRawCoin, 'GET', pageToken);
};
export const getAllEbayLinks = async (oauthToken, pageToken = null) => {
  return await ontologyCall(oauthToken, ONTOLOGY_ENDPOINTS.getAllEbayLinks, 'GET', pageToken);
};
export const getTeamsBasedOnTeamName = async (oauthToken, teamName, pageToken = null) => {
  const params = { parameters: { teamName: teamName } };
  const functionRID = EXEC_FUNCS.getTeamsBasedOnTeamName.functionRID;
  const version = EXEC_FUNCS.getTeamsBasedOnTeamName.version;
  return await executorCall(oauthToken, functionRID, version, pageToken, JSON.stringify(params));
};
export const getPlayersBasedOnPlayerName = async (oauthToken, playerName, pageToken = null) => {
  const params = { parameters: { playerName: playerName } };
  const functionRID = EXEC_FUNCS.getPlayersBasedOnPlayerName.functionRID;
  const version = EXEC_FUNCS.getPlayersBasedOnPlayerName.version;
  return await executorCall(oauthToken, functionRID, version, pageToken, JSON.stringify(params));
};
export const getPlayersBasedOnTeamName = async (oauthToken, teamName, pageToken = null) => {
  const params = { parameters: { teamName: teamName } };
  const functionRID = EXEC_FUNCS.getPlayersBasedOnTeamName.functionRID;
  const version = EXEC_FUNCS.getPlayersBasedOnTeamName.version;
  return await executorCall(oauthToken, functionRID, version, pageToken, JSON.stringify(params));
};
export const getTeamsBasedOnPlayerName = async (oauthToken, playerName, pageToken = null) => {
  const params = { parameters: { playerName: playerName } };
  const functionRID = EXEC_FUNCS.getTeamsBasedOnPlayerName.functionRID;
  const version = EXEC_FUNCS.getTeamsBasedOnPlayerName.version;
  return await executorCall(oauthToken, functionRID, version, pageToken, JSON.stringify(params));
};
export const getItemsFromSetSearch = async (oauthToken, setIDParam, pageToken = null) => {
  const params = { parameters: { setIDParam: setIDParam } };
  const functionRID = EXEC_FUNCS.getItemsFromSetSearch.functionRID;
  const version = EXEC_FUNCS.getItemsFromSetSearch.version;
  return await executorCall(oauthToken, functionRID, version, pageToken, JSON.stringify(params));
};
export const getSetInfo = async (oauthToken, setID, pageToken = null) => {
  const params = { parameters: { currSetID: setID } };
  const functionRID = EXEC_FUNCS.getSetInfo.functionRID;
  const version = EXEC_FUNCS.getSetInfo.version;
  return executorCall(oauthToken, functionRID, version, pageToken, JSON.stringify(params)).then((data) => {
    let dataArray = data['executionResult']['success']['returnValue'];
    return Object.assign({}, ...dataArray.map((attr) => ({ [attr['key']]: attr['value'] })));
  });
};
export const getStaticGroups = async (oauthToken, pageToken = null) => {
  const params = { parameters: {} };
  const functionRID = EXEC_FUNCS.getStaticGroups.functionRID;
  const version = EXEC_FUNCS.getStaticGroups.version;
  return executorCall(oauthToken, functionRID, version, pageToken, JSON.stringify(params)).then((data) => {
    let dataArray = data['executionResult']['success']['returnValue'];
    return Object.assign({}, ...dataArray.map((attr) => ({ [attr['key']]: attr['value'] })));
  });
};
export const getSets = async (oauthToken, keywordParam, yearParam, categoryParm, pageToken = null) => {
  const params = {
    parameters: {
      keywordParam: keywordParam,
      yearParam: yearParam,
      categoryID: categoryParm,
    },
  };
  const functionRID = EXEC_FUNCS.getSets.functionRID;
  const version = EXEC_FUNCS.getSets.version;
  return executorCall(oauthToken, functionRID, version, pageToken, JSON.stringify(params)).then((data) => {
    return data['executionResult']['success']['returnValue'];
  });
};
export const getManuallyValidatedEbayLinks = async (oauthToken, pageToken = null) => {
  return ontologyCall(oauthToken, ONTOLOGY_ENDPOINTS.getManuallyValidatedEbayLinks, 'GET', pageToken);
};
export const getAllValidatedEbayLinks = async (oauthToken, pageToken = null) => {
  return ontologyCall(oauthToken, ONTOLOGY_ENDPOINTS.getAllValidatedEbayLinks, 'GET', pageToken);
};
export const getUnseenEbayLinks = async (oauthToken, pageToken = null) => {
  return ontologyCall(oauthToken, ONTOLOGY_ENDPOINTS.getUnseenEbayLinks, 'GET', pageToken);
};
export const getDeValidatedEbayLinks = async (oauthToken, pageToken = null) => {
  return ontologyCall(oauthToken, ONTOLOGY_ENDPOINTS.getDeValidatedEbayLinks, 'GET', pageToken);
};
/**
 * Returns all ebay links for a given item.
 * @param { string } itemID
 * @param { string } nextPageToken
 */
export const getEbayLinksForItem = async (oauthToken, itemID, pageToken = null) => {
  const params = {
    parameters: {
      itemID: itemID,
    },
  };
  const functionRID = EXEC_FUNCS.getEbayLinksForItem.functionRID;
  const version = EXEC_FUNCS.getEbayLinksForItem.version;
  return executorCall(oauthToken, functionRID, version, pageToken, JSON.stringify(params)).then((data) => {
    return data['executionResult']['success']['returnValue'];
  });
};
/**
 * Returns all manual validated ebay links for a given item.
 * If autoValidAccepted is true, it will also return links that are auto validated.
 * @param { string } itemID
 * @param { boolean } autoValidatedAccepted
 * @param { string } nextPageToken
 */
export const getValidatedEbayLinksForItem = async (
  oauthToken,
  itemID,
  autoValidatedAccepted = false,
  pageToken = null
) => {
  const params = {
    parameters: {
      itemID: itemID,
      autoValidatedAccepted: autoValidatedAccepted,
    },
  };
  const functionRID = EXEC_FUNCS.getValidatedEbayLinksForItem.functionRID;
  const version = EXEC_FUNCS.getValidatedEbayLinksForItem.version;
  return executorCall(oauthToken, functionRID, version, pageToken, JSON.stringify(params)).then((data) => {
    return data['executionResult']['success']['returnValue'];
  });
};
/**
 * Returns all unseen ebay links for a given item.
 * If autoValidatedAccepted is true, it will also return links that are auto validated.
 * If deValidatedAccepted is true, it will also return links that are de validated.
 * @param { string } itemID
 * @param { boolean } autoValidatedAccepted
 * @param { boolean } deValidatedAccepted
 */
export const getUnseenEbayLinksForItem = async (
  oauthToken,
  itemID,
  autoValidatedAccepted = false,
  deValidatedAccepted = false,
  pageToken = null
) => {
  const params = {
    parameters: {
      itemID: itemID,
      autoValidatedAccepted: autoValidatedAccepted,
      deValidatedAccepted: deValidatedAccepted,
    },
  };
  const functionRID = EXEC_FUNCS.getUnseenEbayLinksForItem.functionRID;
  const version = EXEC_FUNCS.getUnseenEbayLinksForItem.version;
  return executorCall(oauthToken, functionRID, version, pageToken, JSON.stringify(params)).then((data) => {
    return data['executionResult']['success']['returnValue'];
  });
};
/**
 * Returns all merged ebay links for a given item.
 * Requires a number of ebay links already requested.
 * If grade is given, it will only return links with grades. Otherwise it will return links with no grade.
 * If startDate is given, it will only return links with a date after that date.
 * If endDate is given, it will only return links with a date before that date.
 * If loPrice is given, it will only return links with a price higher than that price.
 * If hiPrice is given, it will only return links with a price lower than that price.
 * @param { string } itemID
 * @param { int } numDone
 * @param { boolean } grade
 * @param { string } startDate
 * @param { string } endDate
 * @param { int } loPrice
 * @param { int } hiPrice
 */
export const getMergedEbayLinksForItem = async (
  oauthToken,
  itemID,
  numDone,
  grade = false,
  startDate = null,
  endDate = null,
  loPrice = null,
  hiPrice = null
) => {
  const params = {
    parameters: {
      itemID: itemID,
      numDone: numDone,
    },
  };
  if (grade) {
    params.parameters['grade'] = grade;
  }
  if (startDate) {
    params.parameters['startDate'] = startDate;
  }
  if (endDate) {
    params.parameters['endDate'] = endDate;
  }
  if (loPrice) {
    params.parameters['loPrice'] = loPrice;
  }
  if (hiPrice) {
    params.parameters['hiPrice'] = hiPrice;
  }
  const functionRID = EXEC_FUNCS.getMergedEbayLinksForItem.functionRID;
  const version = EXEC_FUNCS.getMergedEbayLinksForItem.version;
  return executorCall(oauthToken, functionRID, version, null, JSON.stringify(params)).then((data) => {
    return data['executionResult']['success']['returnValue'];
  });
};
/**
 * Returns all ebay links for a batch of items.
 * @param { string[] } itemIDs
 */
export const getBatchEbayLinksForItems = async (oauthToken, itemIDs, pageToken = null) => {
  const params = {
    parameters: {
      itemIDList: itemIDs,
    },
  };
  const functionRID = EXEC_FUNCS.getBatchEbayLinksForItems.functionRID;
  const version = EXEC_FUNCS.getBatchEbayLinksForItems.version;
  return executorCall(oauthToken, functionRID, version, pageToken, JSON.stringify(params)).then((data) => {
    return data['executionResult']['success']['returnValue'];
  });
};
/**
 * Returns all manual validated ebay links for a batch of items.
 * If autoValidAccepted is true, it will also return links that are auto validated.
 * @param { string[] } itemIDs
 * @param { boolean } autoValidatedAccepted
 */
export const getBatchValidatedEbayLinksForItems = async (
  oauthToken,
  itemIDs,
  autoValidatedAccepted = false,
  pageToken = null
) => {
  const params = {
    parameters: {
      itemIDList: itemIDs,
      autoValidatedAccepted: autoValidatedAccepted,
    },
  };
  const functionRID = EXEC_FUNCS.getBatchValidatedEbayLinksForItems.functionRID;
  const version = EXEC_FUNCS.getBatchValidatedEbayLinksForItems.version;
  return executorCall(oauthToken, functionRID, version, pageToken, JSON.stringify(params)).then((data) => {
    return data['executionResult']['success']['returnValue'];
  });
};
/**
 * Returns all unseen ebay links for a batch of items.
 * If autoValidatedAccepted is true, it will also return links that are auto validated.
 * If deValidatedAccepted is true, it will also return links that are de validated.
 * @param { string[] } itemIDs
 * @param { boolean } autoValidatedAccepted
 * @param { boolean } deValidatedAccepted
 */
export const getBatchUnseenEbayLinksForItems = async (
  oauthToken,
  itemIDs,
  autoValidatedAccepted = false,
  deValidatedAccepted = false,
  pageToken = null
) => {
  const params = {
    parameters: {
      itemIDList: itemIDs,
      autoValidatedAccepted: autoValidatedAccepted,
      deValidatedAccepted: deValidatedAccepted,
    },
  };
  const functionRID = EXEC_FUNCS.getBatchUnseenEbayLinksForItems.functionRID;
  const version = EXEC_FUNCS.getBatchUnseenEbayLinksForItems.version;
  return executorCall(oauthToken, functionRID, version, pageToken, JSON.stringify(params)).then((data) => {
    return data['executionResult']['success']['returnValue'];
  });
};
/**
 * Returns merged ebay links for a batch of items.
 * If grade is given, it will only return links with that grade.
 * If startDate is given, it will only return links with a date after that date.
 * If endDate is given, it will only return links with a date before that date.
 * If loPrice is given, it will only return links with a price higher than that price.
 * If hiPrice is given, it will only return links with a price lower than that price.
 * @param { string[] } itemIDs
 * @param { string } grade
 * @param { string } startDate
 * @param { string } endDate
 * @param { number } loPrice
 * @param { number } hiPrice
 */
export const getBatchMergedEbayLinksForItems = async (
  oauthToken,
  itemIDs,
  grade = null,
  startDate = null,
  endDate = null,
  loPrice = null,
  hiPrice = null,
  pageToken = null
) => {
  const params = {
    parameters: {
      itemIDList: itemIDs,
    },
  };
  if (grade) {
    params.parameters.grade = grade;
  }
  if (startDate) {
    params.parameters.startDate = startDate;
  }
  if (endDate) {
    params.parameters.endDate = endDate;
  }
  if (loPrice) {
    params.parameters.loPrice = loPrice;
  }
  if (hiPrice) {
    params.parameters.hiPrice = hiPrice;
  }
  const functionRID = EXEC_FUNCS.getBatchMergedEbayLinksForItems.functionRID;
  const version = EXEC_FUNCS.getBatchMergedEbayLinksForItems.version;
  return executorCall(oauthToken, functionRID, version, pageToken, JSON.stringify(params)).then((data) => {
    return data['executionResult']['success']['returnValue'];
  });
};

/**
 * Returns alternate ebay links given an ebay link.
 * @param { string } ebayID
 */
export const getAlternateEbayLinks = async (oauthToken, ebayID, pageToken = null) => {
  const params = {
    parameters: {
      ebayID: ebayID,
    },
  };
  const functionRID = EXEC_FUNCS.getAlternateEbayLinks.functionRID;
  const version = EXEC_FUNCS.getAlternateEbayLinks.version;
  return executorCall(oauthToken, functionRID, version, pageToken, JSON.stringify(params)).then((data) => {
    return data['executionResult']['success']['returnValue'];
  });
};

/**
 * Returns alternate ebay links given an ebay link.
 * @param { string } ebayID
 * @param { int } startDate
 * @param { int } endDate
 */
export const getUnseenEbayLinksQuery = async (
  oauthToken,
  numResults,
  sportID,
  startDate,
  endDate,
  minPrice,
  maxPrice,
  sortBy,
  sortAsc,
  pageToken = null
) => {
  let paramsObj = {
    sportID: sportID,
  };
  if (numResults) paramsObj.numResults = numResults;
  if (startDate) paramsObj.startDate = startDate;
  if (endDate) paramsObj.endDate = endDate;
  if (minPrice) paramsObj.minPrice = minPrice;
  if (maxPrice) paramsObj.maxPrice = maxPrice;
  if (sortBy) paramsObj.sortBy = sortBy;
  if (sortAsc) paramsObj.sortAsc = sortAsc;
  const params = { parameters: paramsObj };
  const functionRID = EXEC_FUNCS.getUnseenEbayLinksQuery.functionRID;
  const version = EXEC_FUNCS.getUnseenEbayLinksQuery.version;
  return executorCall(oauthToken, functionRID, version, pageToken, JSON.stringify(params)).then((data) => {
    return data['executionResult']['success']['returnValue'];
  });
};

export const alternateRecordSearch = async (oauthToken, searchParam, numResults, pageToken = null) => {
  let paramsObj = {
    searchParam: searchParam,
  };
  if (numResults) paramsObj.numResults = numResults;
  const params = { parameters: paramsObj };
  const functionRID = EXEC_FUNCS.alternateRecordSearch.functionRID;
  const version = EXEC_FUNCS.alternateRecordSearch.version;
  return executorCall(oauthToken, functionRID, version, pageToken, JSON.stringify(params)).then((data) => {
    return data['executionResult']['success']['returnValue'];
  });
};

// PPR Functions

/**
 * Returns the total number of sets for a given sport and range of years.
 */
export const pprGetTotalSetSize = async (oauthToken, sportID, yearArray) => {
  const params = {
    parameters: {
      sportID: sportID,
      yearArray: yearArray,
    },
  };
  const functionRID = EXEC_FUNCS.pprGetTotalSetSize.functionRID;
  const version = EXEC_FUNCS.pprGetTotalSetSize.version;
  return executorCall(oauthToken, functionRID, version, null, JSON.stringify(params)).then((data) => {
    return data['executionResult']['success']['returnValue'];
  });
};

/**
 * Returns the sets for a given sport and range of years.
 * LegacyIDToken is used to paginate through the results.
 */
export const pprGetTotalSets = async (oauthToken, sportID, yearArray, legacyIDToken = 0) => {
  const params = {
    parameters: {
      sportID: sportID,
      yearArray: yearArray,
      legacyIDToken: legacyIDToken,
    },
  };
  const functionRID = EXEC_FUNCS.pprGetTotalSets.functionRID;
  const version = EXEC_FUNCS.pprGetTotalSets.version;
  return executorCall(oauthToken, functionRID, version, null, JSON.stringify(params)).then((data) => {
    return data['executionResult']['success']['returnValue'];
  });
};

/**
 * Returns the players for a list of sets.
 */
export const pprGetPlayersPerSets = async (oauthToken, setsArray) => {
  const params = {
    parameters: {
      setsArray: setsArray,
    },
  };
  const functionRID = EXEC_FUNCS.pprGetPlayersPerSets.functionRID;
  const version = EXEC_FUNCS.pprGetPlayersPerSets.version;
  return executorCall(oauthToken, functionRID, version, null, JSON.stringify(params)).then((data) => {
    return data['executionResult']['success']['returnValue'];
  });
};

/**
 * Returns the PPM for given players and years.
 */
export const pprGetPricePlayerPercentageMatrix = async (oauthToken, playerIDs, setYears) => {
  const params = {
    parameters: {
      playerIDs: playerIDs,
      setYears: setYears,
    },
  };
  const functionRID = EXEC_FUNCS.pprGetPricePlayerPercentageMatrix.functionRID;
  const version = EXEC_FUNCS.pprGetPricePlayerPercentageMatrix.version;
  return executorCall(oauthToken, functionRID, version, null, JSON.stringify(params)).then((data) => {
    return data['executionResult']['success']['returnValue'];
  });
};

// intersections
export async function intersectionPagination(oathToken, previousLegacyId, data) {
  let combinedSearch = [];
  let results = await intersectionSearchDriver(oathToken, previousLegacyId, data);
  previousLegacyId = +results[results.length - 1][16];
  combinedSearch.push(results);
  while (results.length) {
    results = await intersectionSearchDriver(oathToken, previousLegacyId, data);
    combinedSearch.push(results);
    if (results.length) {
      previousLegacyId = +results[results.length - 1][16];
    }
  }
  return combinedSearch.flat();
}
export async function intersectionSearchDriver(oauthToken, previousLegacyId, data) {
  // TODO: make global constant and use in intersection query interface files as well
  let queryList = {
    inclusivePlayerName: 'inclusivePlayerNames',
    exclusivePlayerName: 'exclusivePlayerNames',
    inclusiveSet: 'inclusiveSetIDs',
    exclusiveSet: 'exclusiveSetIDs',
    inclusiveSport: 'inclusiveSportIDs',
    exclusiveSport: 'exclusiveSportIDs',
    inclusiveYear: 'inclusiveYears',
    exclusiveYear: 'exclusiveYears',
    inclusiveAttribute: 'inclusiveAttributes',
    exclusiveAttribute: 'exclusiveAttributes',
    inclusiveSetType: 'inclusiveTypes',
    exclusiveSetType: 'exclusiveTypes',
    inclusiveTeamName: 'inclusiveTeams',
    exclusiveTeamName: 'exclusiveTeams',
    inclusiveBrand: 'inclusiveBrands',
    exclusiveBrand: 'exclusiveBrands',
    inclusiveManufacturer: 'inclusiveManus',
    exclusiveManufacturer: 'exclusiveManus',
  };
  const params = {
    previousLegacyId,
  };
  for (let key in queryList) {
    params[queryList[key]] = [];
  }
  for (let i = 0; i < data.length; i++) {
    let base = data[i].inclusive ? 'inclusive' : 'exclusive';
    let termType = data[i].termType.replace(/\s+/g, '');
    params[queryList[base + termType]].push(data[i].term);
  }
  return intersectionSearch(oauthToken, params);
}

export const intersectionSearch = async (oauthToken, paramsObj, pageToken = null) => {
  const params = {
    parameters: paramsObj,
  };
  const functionRID = EXEC_FUNCS.intersectionSearch.functionRID;
  const version = EXEC_FUNCS.intersectionSearch.version;
  return executorCall(oauthToken, functionRID, version, pageToken, JSON.stringify(params)).then((data) => {
    return data['executionResult']['success']['returnValue'];
  });
};

// import API calls
export const importItems = async (oauthToken, rowParams) => {
  const params = { parameters: rowParams };
  return ontologyCall(oauthToken, ONTOLOGY_ENDPOINTS.importItems, 'POST', null, JSON.stringify(params));
};
export const importSixItems = async (oauthToken, rowParams) => {
  const params = { parameters: rowParams };
  return ontologyCall(oauthToken, ONTOLOGY_ENDPOINTS.importSixItems, 'POST', null, JSON.stringify(params));
};

// setter API calls
/**
 * This creates a new player, does not add link to sports card
 * @param {string} playerName
 * @returns
 */
export const addPlayer = async (oauthToken, playerName) => {
  const params = { parameters: { playerName } };
  return await ontologyCall(oauthToken, ONTOLOGY_ENDPOINTS.addPlayer, 'POST', null, JSON.stringify(params));
};
/**
 * This creates a new team, does not add link to sports card
 * @param {string} teamName
 * @returns
 */
export const addTeam = async (oauthToken, teamName) => {
  const params = { parameters: { teamName } };
  return await ontologyCall(oauthToken, ONTOLOGY_ENDPOINTS.addTeam, 'POST', null, JSON.stringify(params));
};
/**
 * This creates a new static group, within a specific groupname
 * @param {string} groupName
 * @param {string} newStaticGroup
 * @returns
 */
export const addStaticGroups = async (oauthToken, groupName, newStaticGroup) => {
  const params = {
    parameters: {
      groupName,
      newStaticGroup,
    },
  };
  return await ontologyCall(oauthToken, ONTOLOGY_ENDPOINTS.addStaticGroups, 'POST', null, JSON.stringify(params));
};
/**
 * Driver Function for editing items in PGS.
 * @param {string} oauthToken
 * @param {string[]} tableChanges
 */
export const editAllItemInfo = async (oauthToken, tableChanges) => {
  let returnValues = [];
  for (const changeColumn in tableChanges) {
    for (const itemId in tableChanges[changeColumn]) {
      let changeString = tableChanges[changeColumn][itemId]['changedValue'];
      let changeRow = tableChanges[changeColumn][itemId]['row'];
      if (changeColumn === 'percentage') {
        try {
          let playerName = tableChanges[changeColumn][itemId]['player'];
          let setYear = tableChanges[changeColumn][itemId]['setYear'];
          await handleAllPPM(oauthToken, itemId, playerName, changeString, setYear);
        } catch (err) {
          throw err;
        }
      } else {
        try {
          await editItemInfo(oauthToken, itemId, changeColumn, changeString);
        } catch (err) {
          returnValues.push({ changeString, changeColumn, changeRow });
        }
      }
    }
  }
  return returnValues;
};
export const editAllItemInfoStrings = async (oauthToken, tableChanges) => {
  let newTable = { ...tableChanges };
  let returnValues = [];
  let percentages = [];
  let rows = [];
  for (const itemId in newTable) {
    if (newTable[itemId].hasOwnProperty('percentage')) {
      percentages.push({ percentage: newTable[itemId].percentage, itemId });
    }
    rows.push(editItemInfoStrings(oauthToken, newTable[itemId], itemId));
  }
  while (rows.length) {
    const slicedArray = rows.splice(0, 10);
    try {
      await Promise.all(slicedArray);
    } catch (err) {
      console.log(err);
      returnValues.push(err);
    }
  }
  for (let i = 0; i < percentages.length; i++) {
    let changeString = percentages[i].percentage.changedValue;
    let itemId = percentages[i].itemId;
    let playerName = percentages[i].percentage['player'];
    let setYear = percentages[i].percentage['setYear'];
    try {
      await handleAllPPM(oauthToken, itemId, playerName, changeString, setYear);
    } catch (err) {
      returnValues.push(`PPM Fail ${itemId} ${playerName} ${setYear}`);
    }
  }
  return returnValues;
};
export const editItemInfoStrings = async (oauthToken, row, itemId) => {
  let {
    defaultDescription,
    cardNum,
    magDescription,
    bookDescription,
    webDescription,
    gradedCardDescription,
    eBayCardDescription,
    playerName,
    teamName,
    genre,
    flags,
    type,
    cardSize,
    sports,
    character,
    attributes,
    prop,
    runPrintg,
    serial,
    cardSort,
    factor,
    weight,
    currentLowPrice,
    currentHighPrice,
  } = row;
  const params = {
    parameters: {
      viewMainTable: itemId,
      itemsBase: itemId,
      defaultDescription,
      cardNum,
      magDescription,
      bookDescription,
      webDescription,
      gradedCardDescription,
      eBayCardDescription,
      playerName,
      teamName,
      genre,
      flags,
      type,
      cardSize,
      sports,
      character,
      attributes,
      prop,
      runPrintg,
      serial,
      cardSort,
      factor,
      weight,
      currentLowPrice,
      currentHighPrice,
    },
  };
  return await ontologyCall(oauthToken, ONTOLOGY_ENDPOINTS.editItemInfoStrings, 'POST', null, JSON.stringify(params));
};
/**
 * The main function to call to edit items in PGS search and view table. This works for all columns
 * excluding players/teams and percentage.
 *
 * @param {string} itemId;
 * @param {string} changeColumn;
 * @param {string} changeString;
 * @param {string} changeInt;
 * @param {string} changeDouble;
 */
export const editItemInfo = async (
  oauthToken,
  itemId,
  changeColumn,
  changeString = undefined,
  changeInt = undefined,
  changeDouble = undefined
) => {
  const params = {
    parameters: {
      viewMainTable: itemId,
      itemsBase: itemId,
      changeColumn,
      changeString,
      changeInt,
      changeDouble,
    },
  };
  return await ontologyCall(oauthToken, ONTOLOGY_ENDPOINTS.editItemInfo, 'POST', null, JSON.stringify(params));
};
/**
 * This links a new player to all teams on a card, or a team to all players on a card.
 * It then links all new player-team combos to the sports card. If adding a player, send
 * the playerName and all teams (seperated with "; ") currently on card. If adding a
 * team, send a team with all players (seperated with "; ") on the card
 *
 * @param {*} itemId
 * @param {*} playerNames
 * @param {*} teamNames
 * @returns
 */
export const addPlayersAndTeams = async (oauthToken, itemId, playerNames, teamNames) => {
  const params = {
    parameters: {
      viewMainTable: itemId,
      playerNames,
      teamNames,
      sportsCard: itemId,
    },
  };
  return await ontologyCall(oauthToken, ONTOLOGY_ENDPOINTS.addPlayersAndTeams, 'POST', null, JSON.stringify(params));
};
/**
 * Change the validation status of a given ebay link.
 * @param { string } ebayLinkID
 * @param { string } validationStatus
 */
export const changeEbayLinkValidationStatus = async (oauthToken, ebayLinkID, validationStatus) => {
  const params = {
    parameters: {
      ebay_object: ebayLinkID,
      validation: validationStatus,
    },
  };
  return await ontologyCall(
    oauthToken,
    ONTOLOGY_ENDPOINTS.changeEbayLinkValidationStatus,
    'POST',
    null,
    JSON.stringify(params)
  );
};
/**
 * Change the grade or associated item of a given ebay link.
 * @param { string } ebayLinkID
 * @param { Double } grade
 * @param { string } gradedBy
 * @param { string } itemID
 */
export const changeEbayLink = async (oauthToken, ebayLinkID, grade = null, gradedBy = null, itemID = null) => {
  const params = {
    parameters: {
      ebay_object: ebayLinkID,
    },
  };
  if (grade) {
    params.parameters.grade = grade;
  }
  if (gradedBy) {
    params.parameters.graded_by = gradedBy;
  }
  if (itemID) {
    params.parameters.new_item = itemID;
  }
  return await ontologyCall(oauthToken, ONTOLOGY_ENDPOINTS.changeEbayLink, 'POST', null, JSON.stringify(params));
};
export const editSetInfo = async (oauthToken, inputValues) => {
  let date;
  if (!isNaN(inputValues.setReleaseDate)) {
    date = new Date(inputValues.setReleaseDate).toISOString();
  } else {
    date = undefined;
  }
  console.log(date);
  const params = {
    parameters: {
      currSetID: inputValues.setId,
      magDesc: inputValues.setMagDesc,
      bookDesc: inputValues.setBookDesc,
      webDesc: inputValues.setWebDesc,
      defaultDesc: inputValues.setDefaultDesc,
      gradedCardDesc: inputValues.setGradedCardDesc,
      flags: inputValues.setFlags,
      setType: inputValues.setType,
      setBlurb: inputValues.setBlurb,
      setBrand: inputValues.setBrand,
      setManuf: inputValues.setManuf,
      setReleaseDate: '',
    },
  };
  if (date) params.parameters.setReleaseDate = date;
  console.log(params);
  return ontologyCall(oauthToken, ONTOLOGY_ENDPOINTS.editSetInfo, 'POST', null, JSON.stringify(params));
};
export const addItemToPPM = async (oauthToken, itemId, playerName, percentage, nextPageToken = null) => {
  const params = {
    parameters: {
      itemId,
      playerName,
      percentage,
    },
  };
  return ontologyCall(oauthToken, ONTOLOGY_ENDPOINTS.addItemToPPM, 'POST', null, JSON.stringify(params));
};

export const getPricePlayerPercentageMatrix = async (oauthToken, playerName, setYear, nextPageToken = null) => {
  const params = {
    parameters: {
      playerName,
      setYear,
    },
  };
  const functionRID = EXEC_FUNCS.getPricePlayerPercentageMatrix.functionRID;
  const version = EXEC_FUNCS.getPricePlayerPercentageMatrix.version;
  return executorCall(oauthToken, functionRID, version, nextPageToken, JSON.stringify(params));
};

export const getItemsBaseFromPPM = async (oauthToken, PPM, nextPageToken = null) => {
  const params = {
    parameters: {
      PPM,
    },
  };
  const functionRID = EXEC_FUNCS.getItemsBaseFromPPM.functionRID;
  const version = EXEC_FUNCS.getItemsBaseFromPPM.version;
  return executorCall(oauthToken, functionRID, version, nextPageToken, JSON.stringify(params));
};

export async function handleChangePricePercentageMatrix(oathToken, PPM, percentage) {
  const params = {
    parameters: {
      PPM,
      percentage,
    },
  };
  return ontologyCall(
    oathToken,
    ONTOLOGY_ENDPOINTS.handleChangePricePercentageMatrix,
    'POST',
    null,
    JSON.stringify(params)
  );
}

export const getPricesCurrentBaseWithItemsBase = async (oauthToken, itemsBase, nextPageToken = null) => {
  const params = {
    parameters: {
      itemsBase,
    },
  };
  const functionRID = EXEC_FUNCS.getPricesCurrentBaseWithItemsBase.functionRID;
  const version = EXEC_FUNCS.getPricesCurrentBaseWithItemsBase.version;
  return executorCall(oauthToken, functionRID, version, nextPageToken, JSON.stringify(params));
};

export const getPricesRawWithPricesBase = async (oauthToken, pricesBase, nextPageToken = null) => {
  const params = {
    parameters: {
      pricesBase,
    },
  };
  const functionRID = EXEC_FUNCS.getPricesRawWithPricesBase.functionRID;
  const version = EXEC_FUNCS.getPricesRawWithPricesBase.version;
  return executorCall(oauthToken, functionRID, version, nextPageToken, JSON.stringify(params));
};

export const handlePPMPricingChangePricesRaw = async (
  oauthToken,
  pricesRaw,
  itemsBase,
  percentage,
  nextPageToken = null
) => {
  const params = {
    parameters: {
      pricesRaw,
      itemsBase,
      percentage,
    },
  };
  return ontologyCall(
    oauthToken,
    ONTOLOGY_ENDPOINTS.handlePPMPricingChangePricesRaw,
    'POST',
    null,
    JSON.stringify(params)
  );
};

export const handlePPMPricingChangeViewMainTable = async (oauthToken, itemsBase, percentage, nextPageToken = null) => {
  const params = {
    parameters: {
      itemsBase,
      percentage,
    },
  };
  return ontologyCall(
    oauthToken,
    ONTOLOGY_ENDPOINTS.handlePPMPricingChangeViewMainTable,
    'POST',
    null,
    JSON.stringify(params)
  );
};

export const getPricesRawBaseWithItemsBase = async (oauthToken, itemsBase, nextPageToken = null) => {
  const params = {
    parameters: {
      itemsBase,
    },
  };
  const functionRID = EXEC_FUNCS.getPricesRawBaseWithItemsBase.functionRID;
  const version = EXEC_FUNCS.getPricesRawBaseWithItemsBase.version;
  return executorCall(oauthToken, functionRID, version, nextPageToken, JSON.stringify(params));
};

export async function handleAllPPM(oauthToken, itemId, playerName, percentage, setYear) {
  try {
    await addItemToPPM(oauthToken, itemId, playerName, percentage);
    let PPM = await getPricePlayerPercentageMatrix(oauthToken, playerName, setYear);
    PPM = PPM.executionResult.success.returnValue;
    let PPMItemIds = PPM.map((ppm) => ppm.primaryKey.price_matrix_id);
    let [itemsBase, ppmSuccess] = await Promise.all([
      getItemsBaseFromPPM(oauthToken, PPM),
      handleChangePricePercentageMatrix(oauthToken, PPMItemIds, percentage),
    ]);
    itemsBase = itemsBase.executionResult.success.returnValue;
    let itemsBaseItemIds = itemsBase.map((item) => item?.primaryKey?.item_id);
    let pricesRaw = await getPricesRawBaseWithItemsBase(oauthToken, itemsBase);
    pricesRaw = pricesRaw.executionResult.success.returnValue;
    console.log(pricesRaw);
    await handlePPMPricingChangeViewMainTable(oauthToken, [itemId, ...itemsBaseItemIds], percentage);
    await handlePPMPricingChangePricesRaw(oauthToken, pricesRaw, itemsBaseItemIds, percentage);
    return 'success';
  } catch (err) {
    throw err;
  }
}

/**
 * Update an eBay Sale with a new Linkage
 * @param { string } ebayLinkID
 * @param { string } altLinkID
 */
export const updateEbaySaleLink = async (oauthToken, ebayLinkID, altLinkID) => {
  const params = {
    parameters: {
      ebayObject: ebayLinkID,
      rawObject: altLinkID,
    },
  };
  return await ontologyCall(oauthToken, ONTOLOGY_ENDPOINTS.updateEbaySaleLink, 'POST', null, JSON.stringify(params));
};

export const playerMatch = async (oauthToken, defaultDescription) => {
  const params = {
    parameters: {
      defaultDescription,
    },
  };
  const functionRID = EXEC_FUNCS.playerMatch.functionRID;
  const version = EXEC_FUNCS.playerMatch.version;
  return executorCall(oauthToken, functionRID, version, null, JSON.stringify(params));
};

/**
 * Delete all selected items.
 * @param { string } oauthToken
 * @param { string[] } itemID
 */
export const deleteItems = async (oauthToken, itemID) => {
  const params = {
    parameters: {
      itemID,
    },
  };
  return await ontologyCall(oauthToken, ONTOLOGY_ENDPOINTS.deleteAllItems, 'POST', null, JSON.stringify(params));
};

/**
 * Edits headerlines.
 * Headerlines come in a dictionary with the key being the headerline ID
 * and the value being a dictionary with the key being the field name and
 * the value being the new value.
 * @param { string } oauthToken
 * @param { * } headerlineChanges
 */
export const editHeaderlineChanges = async (oauthToken, headerlineChanges) => {
  Object.keys(headerlineChanges).forEach((itemID) => {
    Object.keys(headerlineChanges[itemID]).forEach((field) => {
      editItemInfo(oauthToken, itemID, field, headerlineChanges[itemID][field]);
    });
  });
};
