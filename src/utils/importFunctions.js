import { importItems, importThreeItems } from '../services/API';
import { Queue } from './queue';
import { ImportError } from './error';

const REQ_BATCH_SIZE = 45;
const REQ_SIZE = 3;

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

function rowParamsHelper(row, header) {
  let rowParams = {};
  for (let i = 0; i < header.length; i++) {
    if (row[i] !== null) {
      rowParams[checklistColumnToKey[header[i]]] = row[i];
    }
  }
  return rowParams;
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

/**
 * Makes API calls for Param Items (Initial Run)
 * @param {string} oauthToken
 * @param {Queue} params
 * @param {*} stateCallback
 * @param {Integer} size
 * @returns {Queue}
 */
async function paramRunner(oauthToken, params, size, stateCallback = null, newSetSize = 0) {
  let endPosition = 0;
  let retries = new Queue();
  let promises = [];
  let batch = [];
  let paramList = [];
  let paramTracker = [];
  let modifiedParams = {};
  let loadbar = 0;

  while (!params.isEmpty()) {
    promises = [];
    endPosition = Math.min(REQ_BATCH_SIZE, params.length);
    batch = params.batchDequeue(endPosition);

    for (let i = 0; i < batch.length; i += REQ_SIZE) {
      paramList = batch.slice(i, i + REQ_SIZE);
      if (paramList.length < REQ_SIZE) {
        for (var j = 0; j < paramList.length; j++) {
          promises.push(importItems(oauthToken, paramList[j]));
          paramTracker.push([paramList[j]]);
        }
      } else {
        modifiedParams = modifyParams(paramList);
        promises.push(importThreeItems(oauthToken, modifiedParams));
        paramTracker.push(paramList);
      }
    }

    loadbar = ((endPosition + newSetSize - REQ_BATCH_SIZE / 2.0) * 1.0) / size;
    if (stateCallback) {
      stateCallback(Math.max(loadbar, 0));
    }

    await Promise.allSettled(promises).then((results) => {
      let rejectedResults = results
        .map((result, index) => {
          if (result.status === 'rejected') {
            return index;
          }
          return null;
        })
        .filter((result) => result !== null);
      rejectedResults.forEach((index) => {
        paramTracker[index].forEach((param) => {
          retries.enqueue(param);
        });
      });
    });

    loadbar = ((endPosition + newSetSize) * 1.0) / size;
    if (stateCallback !== null) {
      stateCallback(Math.max(loadbar, 0));
    }
  }
  return retries;
}

/**
 * Makes API calls for Param Items (Retries)
 * @param {string} oauthToken
 * @param {Queue} params
 * @param {*} stateCallback
 */
async function retryRunner(oauthToken, params) {
  let promises = [];
  let batch = [];
  let paramTracker = [];
  let failedParams = [];
  while (!params.isEmpty()) {
    promises = [];
    batch = params.batchDequeue(REQ_BATCH_SIZE);
    for (let i = 0; i < batch.length; i += 1) {
      promises.push(importItems(oauthToken, batch[i]));
      paramTracker.push(batch[i]);
    }
    await Promise.allSettled(promises).then((results) => {
      let rejectedResults = results
        .map((result, index) => {
          if (result.status === 'rejected') {
            return index;
          }
          return null;
        })
        .filter((result) => result !== null);
      rejectedResults.forEach((index) => {
        failedParams.push(paramTracker[index]);
      });
    });
  }
  return failedParams;
}

/**
 * Iterates through queue and makes API calls to import items, using helper functions.
 * @param {*} oauthToken
 * @param { Queue } newSetParams
 * @param { Queue } oldSetParams
 * @param {*} stateCallback
 */
async function promiseDeliverer(oauthToken, newSetParams, oldSetParams, stateCallback = null) {
  const newSetSize = newSetParams.length;
  const totalSize = newSetSize + oldSetParams.length;
  let failedParams = [];
  const newSetRetries = await paramRunner(oauthToken, newSetParams, totalSize, stateCallback);
  if (!newSetRetries.isEmpty()) {
    failedParams = await retryRunner(oauthToken, newSetRetries);
  }
  if (!oldSetParams.isEmpty()) {
    const oldSetRetries = await paramRunner(oauthToken, oldSetParams, totalSize, stateCallback);
    if (!oldSetRetries.isEmpty()) {
      failedParams = failedParams.concat(await retryRunner(oauthToken, oldSetRetries));
    }
  }
  if (failedParams.length > 0) {
    throw new ImportError(`Failed to Import ${failedParams.length} Items`, failedParams);
  }
}

/**
 * Starts import process and passes in parameters to helper functions.
 * @param {string} oauthToken
 * @param {Array} data
 */
export async function importDriver(oauthToken, data, stateCallback = null) {
  const newSetParams = new Queue();
  const oldSetParams = new Queue();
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
      newSetParams.enqueue(rowParams);
    } else {
      oldSetParams.enqueue(rowParams);
    }
  }
  return promiseDeliverer(oauthToken, newSetParams, oldSetParams, stateCallback);
}
