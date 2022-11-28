// OLD
const ontologyRID = 'ri.ontology.main.ontology.b034a691-27e9-4959-9bcc-bc99b1552c97';
const bearerToken = process.env.REACT_APP_PGS_BEARER_TOKEN;
const headers = {
  'Content-Type': 'application/json',
  Authorization: `Bearer ${bearerToken}`,
};
const corsProxy = 'https://cors-pgs.herokuapp.com/';
const urlBase = `${corsProxy}https://beckett.palantirfoundry.com/api/v1/ontologies/${ontologyRID}`;

const checklistColumnToKey = {
  RC: 'RC',
  Autograph: 'autograph',
  BKDescription: 'bkDescription',
  Brand: 'brand',
  Character: 'character',
  CardNumber: 'cardNumber',
  DefaultDescription: 'defaultDescription',
  Factor: 'factor',
  Flags: 'flags',
  Genre: 'genre',
  Manufacturer: 'manufacturer',
  Memorabilia: 'memorabilia',
  MGDescription: 'mgDescription',
  Notes: 'notes',
  OtherAttributes: 'otherAttributes',
  Player: 'player',
  PrintRun: 'printRun',
  Property: 'property',
  Seeding: 'seeding',
  Serial: 'serial',
  Serialnum: 'serialnum',
  SetFactor: 'setFactor',
  SetName: 'setName',
  SetType: 'setType',
  SetYear: 'setYear',
  SourceSet: 'sourceSet',
  Sport: 'sport',
  TeamName: 'teamName',
  Type: 'typeString',
};

function fetchCall(url, method, headers, body) {
  return fetch(url, {
    method: method,
    headers: headers,
    body: body,
  }).then((response) => {
    if (response.ok) {
      return response.json();
    } else {
      throw new Error(response.statusText);
    }
  });
}

function callAPI(method, url, nextPageToken, body = null) {
  if (nextPageToken) {
    url += `?pageToken=${nextPageToken}`;
  }
  return fetchCall(url, method, headers, body);
}

function apiExecutor(functionRID, version, nextPageToken, body = null) {
  let urlExecutor = `${corsProxy}https://beckett.palantirfoundry.com/function-executor/api/functions/${functionRID}/versions/${version}/executeUntyped`;
  if (nextPageToken) {
    urlExecutor += `?pageToken=${nextPageToken}`;
  }
  return fetchCall(urlExecutor, 'POST', headers, body);
}

export async function getItemsBase(nextPageToken = null) {
  const url = urlBase + '/objects/RegularItemsBase';
  return callAPI('GET', url, nextPageToken);
}

export async function getViewMainTable(nextPageToken = null) {
  const url = urlBase + '/objects/RegularViewMainTable';
  return callAPI('GET', url, nextPageToken);
}

export async function getItemsSportsCard(nextPageToken = null) {
  const url = urlBase + '/objects/RegularItemsSportsCard';
  return callAPI('GET', url, nextPageToken);
}

export async function getTeamsBasedOnTeamName(nextPageToken = null, teamName) {
  const params = { parameters: { teamName: teamName } };
  const functionRID = 'ri.function-registry.main.function.23d256ec-d5d7-4239-a6d6-cdd2123bc4b6';
  const version = '4.2.4';
  return apiExecutor(functionRID, version, nextPageToken, JSON.stringify(params));
}

export async function getPlayersBasedOnPlayerName(nextPageToken = null, playerName) {
  const params = { parameters: { playerName: playerName } };
  const functionRID = 'ri.function-registry.main.function.a2895049-7f8f-4026-aa34-4b803eb0923f';
  const version = '4.2.4';
  return apiExecutor(functionRID, version, nextPageToken, JSON.stringify(params));
}

export async function getPlayersBasedOnTeamName(nextPageToken = null, teamName) {
  const params = { parameters: { teamName: teamName } };
  const functionRID = 'ri.function-registry.main.function.e60387c7-d2bf-47dd-9eee-c434621cd23a';
  const version = '4.2.3';
  return apiExecutor(functionRID, version, nextPageToken, JSON.stringify(params));
}

export async function getTeamsBasedOnPlayerName(nextPageToken = null, playerName) {
  const params = { parameters: { playerName: playerName } };
  const functionRID = 'ri.function-registry.main.function.f8466857-1969-4c5f-8630-095bc78234fd';
  const version = '4.2.3';
  return apiExecutor(functionRID, version, nextPageToken, JSON.stringify(params));
}

function rowParamsHelper(row, header) {
  let rowParams = {};
  for (let i = 0; i < header.length; i++) {
    if (row[i] !== null) {
      rowParams[checklistColumnToKey[header[i]]] = row[i];
    }
  }
  return rowParams;
}

async function importItems(rowParams) {
  const url = urlBase + '/actions/import-card-string/apply';
  const params = { parameters: rowParams };
  return callAPI('POST', url, null, JSON.stringify(params));
}

async function importThreeItems(rowParams) {
  const url = urlBase + '/actions/import-three-cards/apply';
  const params = { parameters: rowParams };
  return callAPI('POST', url, null, JSON.stringify(params));
}

function modifyParams(paramsArray) {
  let newParams = {};
  let currParams = {};
  for (var i = 0; i < paramsArray.length; i++) {
    currParams = paramsArray[i];
    for (const key in currParams) {
      newParams[key + (i + 1)] = currParams[key];
    }
  }
  return newParams;
}

async function promiseDeliverer(newSetParams, oldSetParams) {
  let position = 0;
  const BATCH_SIZE = 60;
  const REQ_SIZE = 3;
  let batch = [];
  let newSetPromises = [];
  let oldSetPromises = [];
  let modifiedParams = {};
  let paramList = [];
  while (position < newSetParams.length) {
    batch = newSetParams.slice(position, position + BATCH_SIZE);
    for (var i = 0; i < batch.length; i += REQ_SIZE) {
      paramList = batch.slice(i, i + REQ_SIZE);
      if (paramList.length < REQ_SIZE) {
        for (var j = 0; j < paramList.length; j++) {
          newSetPromises.push(importItems(paramList[j]));
        }
      } else {
        modifiedParams = modifyParams(paramList);
        newSetPromises.push(importThreeItems(modifiedParams));
      }
    }
    await Promise.allSettled(newSetPromises);
    position += BATCH_SIZE;
  }
  position = 0;
  while (position < oldSetParams.length) {
    batch = oldSetParams.slice(position, position + BATCH_SIZE);
    for (i = 0; i < batch.length; i += REQ_SIZE) {
      paramList = batch.slice(i, i + REQ_SIZE);
      if (paramList.length < REQ_SIZE) {
        for (j = 0; j < paramList.length; j++) {
          oldSetPromises.push(importItems(paramList[j]));
        }
      } else {
        modifiedParams = modifyParams(paramList);
        oldSetPromises.push(importThreeItems(modifiedParams));
      }
      await Promise.allSettled(oldSetPromises);
      position += BATCH_SIZE;
    }
  }
}

export async function importDriver(data) {
  const newSetParams = [];
  const oldSetParams = [];
  const header = data[0];
  let rowParams = {};
  let lastSetYear = '';
  let lastSetName = '';
  let newSet = true;
  let row = [];
  for (let i = 1; i < data.length; i++) {
    row = data[i];
    rowParams = rowParamsHelper(row, header);
    if (rowParams['setYear'] === lastSetYear && rowParams['setName'] === lastSetName) {
      newSet = false;
    } else {
      newSet = true;
    }
    rowParams['newSet'] = newSet.toString();
    lastSetYear = rowParams.setYear;
    lastSetName = rowParams.setName;
    if (newSet) {
      newSetParams.push(rowParams);
    } else {
      oldSetParams.push(rowParams);
    }
  }
  await promiseDeliverer(newSetParams, oldSetParams);
}

export async function getItemsFromSetSearch(setIDParam, nextPageToken = null) {
  const params = { parameters: { setIDParam: setIDParam } };
  const functionRID = 'ri.function-registry.main.function.94e33555-e279-4b5b-9ad4-69d0051d3e65';
  const version = '4.6.2';
  return apiExecutor(functionRID, version, nextPageToken, JSON.stringify(params));
}

/**
 * This creates a new player, does not add link to sports card
 * @param {string} playerName
 * @returns
 */
export async function addPlayer(playerName) {
  const url = urlBase + '/actions/add-player/apply';
  const params = { parameters: { playerName } };
  return callAPI('POST', url, null, JSON.stringify(params));
}

/**
 * This creates a new team, does not add link to sports card
 * @param {string} teamName
 * @returns
 */
export async function addTeam(teamName) {
  const url = urlBase + '/actions/add-team/apply';
  const params = { parameters: { teamName } };
  return callAPI('POST', url, null, JSON.stringify(params));
}

/**
 * This creates a new static group, within a specific groupname
 * @param {string} groupName
 * @param {string} newStaticGroup
 * @returns
 */
export async function addStaticGroups(groupName, newStaticGroup) {
  const url = urlBase + '/actions/add-static-groups/apply';
  const params = {
    parameters: {
      groupName,
      newStaticGroup,
    },
  };
  return callAPI('POST', url, null, JSON.stringify(params));
}

/**
 * The main function to call to edit items in PGS search and view table. This works for all columns
 * excluding players/teams and percentage.
 * 
if (changeColumn === 'defaultDescription' || changeColumn === 'cardNum' ||changeColumn === 'magDescription' ||
    changeColumn === 'bookDescription' ||changeColumn === 'webDescription'||changeColumn === 'gradedCardDescription' ||
    changeColumn === 'eBayCardDescription' || changeColumn === 'playerName' || changeColumn === 'teamName' || 
    changeColumn === 'genre' || changeColumn === 'flags' || changeColumn === 'type'|| changeColumn === 'cardSize' ||
    changeColumn === 'sports' || changeColumn === 'character' || changeColumn === 'attributes' || changeColumn === 'prop')  
    send it a changeString with changeInt and changeDouble undefined
if (changeColumn === 'runPrint' ||  changeColumn === 'serial' || changeColumn === 'cardSort')
    send it changeInt with changeString and changeDouble undefined
if (changeColumn === 'factor' || changeColumn === 'weight' || changeColumn ==='currentLowPrice' || changeColumn === 'currentHighPrice' )
    send it changeDouble with changeString and changeInt undefined
 * 
 * @param {string} itemId;
 * @param {string} changeColumn;
 * @param {string} changeString;
 * @param {string} changeInt;
 * @param {string} changeDouble;
 */
export async function editItemInfo(
  itemId,
  changeColumn,
  changeString = undefined,
  changeInt = undefined,
  changeDouble = undefined
) {
  const url = urlBase + '/actions/edit-items/apply';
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
  return callAPI('POST', url, null, JSON.stringify(params));
}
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
export async function addPlayersAndTeams(itemId, playerNames, teamNames) {
  const url = urlBase + '/actions/addplayersandteam/apply';
  const params = {
    parameters: {
      viewMainTable: itemId,
      playerNames,
      teamNames,
      sportsCard: itemId,
    },
  };
  return callAPI('POST', url, null, JSON.stringify(params));
}

export async function intersectionSearchDriver(data) {
  const params = {};
  params['inclusivePlayerName'] = [];
  params['exclusivePlayerName'] = [];
  params['inclusiveSet'] = [];
  params['exclusiveSet'] = [];
  params['inclusiveYear'] = [];
  params['exclusiveYear'] = [];
  params['inclusiveAttribute'] = [];
  params['exclusiveAttribute'] = [];
  params['inclusiveSetType'] = [];
  params['exclusiveSetType'] = [];
  params['inclusiveTeamName'] = [];
  params['exclusiveTeamName'] = [];
  params['inclusiveBrand'] = [];
  params['exclusiveBrand'] = [];
  params['inclusiveManufacturer'] = [];
  params['exclusiveManufacturer'] = [];

  let base = '';
  let termType = '';

  for (let i = 0; i < data.length; i++) {
    base = data[i].inclusive ? 'inclusive' : 'exclusive';
    termType = data[i].termType.replace(/\s+/g, '');
    params[base + termType].push(data[i].term);
  }
  return this.intersectionSearch(
    params['inclusivePlayerName'],
    params['exclusivePlayerName'],
    params['inclusiveSet'],
    params['exclusiveSet'],
    params['inclusiveYear'],
    params['exclusiveYear'],
    params['inclusiveAttribute'],
    params['exclusiveAttribute'],
    [],
    [],
    params['inclusiveSetType'],
    params['exclusiveSetType'],
    params['inclusiveTeamName'],
    params['exclusiveTeamName'],
    params['inclusiveBrand'],
    params['exclusiveBrand'],
    params['inclusiveManufacturer'],
    params['exclusiveManufacturer']
  );
}

/**
 * This searches for Items using the Intersection API.
 * @param {string[]} inclusivePlayerNames
 * @param {string[]} exclusivePlayerNames,
 * @param {string[]} inclusiveSetIDs,
 * @param {string[]} exclusiveSetIDs,
 * @param {string[]} inclusiveYears,
 * @param {string[]} exclusiveYears,
 * @param {string[]} inclusiveAttributes,
 * @param {string[]} exclusiveAttributes,
 * @param {string[]} inclusiveSportIDs,
 * @param {string[]} exclusiveSportIDs,
 * @param {string[]} inclusiveTypes,
 * @param {string[]} exclusiveTypes,
 * @param {string[]} inclusiveTeamNames,
 * @param {string[]} exclusiveTeamNames,
 * @param {string[]} inclusiveBrands,
 * @param {string[]} exclusiveBrands,
 * @param {string[]} inclusiveManus,
 * @param {string[]} exclusiveManus
 */
export async function intersectionSearch(
  inclusivePlayerNames,
  exclusivePlayerNames,
  inclusiveSetIDs,
  exclusiveSetIDs,
  inclusiveYears,
  exclusiveYears,
  inclusiveAttributes,
  exclusiveAttributes,
  inclusiveSportIDs,
  exclusiveSportIDs,
  inclusiveTypes,
  exclusiveTypes,
  inclusiveTeamNames,
  exclusiveTeamNames,
  inclusiveBrands,
  exclusiveBrands,
  inclusiveManus,
  exclusiveManus
) {
  const functionRID = 'ri.function-registry.main.function.a4241607-4741-4f02-96e5-5ea2c8320fe8';
  const version = '4.6.2';
  const params = {
    parameters: {
      inclusivePlayerNames: inclusivePlayerNames,
      exclusivePlayerNames: exclusivePlayerNames,
      inclusiveSetIDs: inclusiveSetIDs,
      exclusiveSetIDs: exclusiveSetIDs,
      inclusiveYears: inclusiveYears,
      exclusiveYears: exclusiveYears,
      inclusiveAttributes: inclusiveAttributes,
      exclusiveAttributes: exclusiveAttributes,
      inclusiveSportIDs: inclusiveSportIDs,
      exclusiveSportIDs: exclusiveSportIDs,
      inclusiveTypes: inclusiveTypes,
      exclusiveTypes: exclusiveTypes,
      inclusiveTeams: inclusiveTeamNames,
      exclusiveTeams: exclusiveTeamNames,
      inclusiveBrands: inclusiveBrands,
      exclusiveBrands: exclusiveBrands,
      inclusiveManus: inclusiveManus,
      exclusiveManus: exclusiveManus,
    },
  };
  return apiExecutor(functionRID, version, null, JSON.stringify(params)).then((response) => {
    return response['executionResult']['success']['returnValue'];
  });
}
