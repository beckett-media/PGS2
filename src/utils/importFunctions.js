import { importItems, importThreeItems } from '../services/API';

const REQ_BATCH_SIZE = 45;
const REQ_SIZE = 3;

const categoryToID = {
  soccer: 364957,
  'australian rules fb': 687027,
  basketball: 185226,
  boxing: 367265,
  miscsports: 485146,
  'non-sports': 468286,
  tennis: 364955,
  baseball: 185223,
  racing: 186450,
  rugby: 681114,
  hockey: 185225,
  golf: 186451,
  multisport: 367307,
  wrestling: 364956,
  cricket: 681113,
  mma: 475770,
  figurines: 366837,
  pokemon: 477173,
  football: 185224,
};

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

class PromiseQueue {
  static queue = [];
  static pendingPromises = 0;
  static stop = false;

  static enqueue(promise) {
    return new Promise((resolve, reject) => {
      this.queue.push({
        promise,
        resolve,
        reject,
      });
      this.dequeue();
    });
  }

  static dequeue() {
    if (this.pendingPromises > 60) {
      return false;
    }
    if (this.stop) {
      this.queue = [];
      this.stop = false;
      return;
    }
    const nextPromise = this.queue.shift();
    if (!nextPromise) {
      return false;
    }
    try {
      this.pendingPromises += 1;
      nextPromise
        .promise()
        .then((value) => {
          this.pendingPromises -= 1;
          nextPromise.resolve(value);
          this.dequeue();
        })
        .catch((err) => {
          this.pendingPromises -= 1;
          nextPromise.reject(err);
          this.dequeue();
        });
    } catch (err) {
      this.pendingPromises -= 1;
      nextPromise.reject(err);
      this.dequeue();
    }
    return true;
  }
}

const asyncFunc = (text, ms) =>
  new Promise((r) => {
    setTimeout(() => r(text), ms);
  }).then((res) => {});

export const test = () => {
  const timeout = [7000, 3000, 3000, 4000, 4000];
  for (let i = 0; i < 5; i++) {
    PromiseQueue.enqueue(() => asyncFunc(`${i + 1}_func`, timeout[i]));
  }
};

export const batchCalls = async (newSetParams, oldSetParams) => {
  let position = 0;
  let batch = [];
  let newSetPromises = [];
  let modifiedParams = {};
  let paramList = [];
  while (position < newSetParams.length) {
    batch = newSetParams.slice(position, position + REQ_BATCH_SIZE);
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
    position += REQ_BATCH_SIZE;
  }

  position = 0;
  while (position < oldSetParams.length) {
    if (oldSetParams.length < REQ_SIZE) {
      for (j = 0; j < paramList.length; j++) {
        PromiseQueue.enqueue(() => importItems(paramList[j]));
      }
    } else {
      modifiedParams = modifyParams(paramList);
      PromiseQueue.enqueue(() => importThreeItems(paramList[j]));
    }
    position += REQ_SIZE;
  }
};

async function promiseDeliverer(oauthToken, newSetParams, oldSetParams, stateCallback = null) {
  const originalOrderSize = newSetParams.length + oldSetParams.length;
  let position = 0;
  let batch = [];
  let newSetPromises = [];
  let oldSetPromises = [];
  let modifiedParams = {};
  let paramList = [];
  let endPosition = 0;
  let loadbar = 0;
  while (position < newSetParams.length) {
    newSetPromises = [];
    endPosition = Math.min(position + REQ_BATCH_SIZE, newSetParams.length);
    batch = newSetParams.slice(position, endPosition);
    for (var i = 0; i < batch.length; i += REQ_SIZE) {
      paramList = batch.slice(i, i + REQ_SIZE);
      if (paramList.length < REQ_SIZE) {
        for (var j = 0; j < paramList.length; j++) {
          newSetPromises.push(importItems(oauthToken, paramList[j]));
        }
      } else {
        modifiedParams = modifyParams(paramList);
        newSetPromises.push(importThreeItems(oauthToken, modifiedParams));
      }
    }
    loadbar = ((endPosition - REQ_BATCH_SIZE / 2.0) * 1.0) / originalOrderSize;
    if (stateCallback !== null) {
      stateCallback(Math.max(loadbar, 0));
    }
    const results = await Promise.allSettled(newSetPromises);
    if (results.some((r) => r.status === 'rejected')) {
      console.error(`promiseDeliverer failed ${results}`);
      throw new Error('Import failed');
    }
    loadbar = (endPosition * 1.0) / originalOrderSize;
    if (stateCallback !== null) {
      stateCallback(Math.max(loadbar, 0));
    }
    position += REQ_BATCH_SIZE;
  }

  position = 0;
  while (position < oldSetParams.length) {
    oldSetPromises = [];
    endPosition = Math.min(position + REQ_BATCH_SIZE, oldSetParams.length);
    batch = oldSetParams.slice(position, endPosition);
    for (i = 0; i < batch.length; i += REQ_SIZE) {
      paramList = batch.slice(i, i + REQ_SIZE);
      if (paramList.length < REQ_SIZE) {
        for (j = 0; j < paramList.length; j++) {
          oldSetPromises.push(importItems(oauthToken, paramList[j]));
        }
      } else {
        modifiedParams = modifyParams(paramList);
        oldSetPromises.push(importThreeItems(oauthToken, modifiedParams));
      }
    }
    loadbar = ((endPosition + newSetParams.length - REQ_BATCH_SIZE / 2.0) * 1.0) / originalOrderSize;
    if (stateCallback !== null) {
      stateCallback(Math.max(loadbar, 0));
    }
    const results = await Promise.allSettled(oldSetPromises);
    if (results.some((r) => r.status === 'rejected')) {
      console.error(`promiseDeliverer failed ${results}`);
      throw new Error('Import failed');
    }
    loadbar = ((endPosition + newSetParams.length) * 1.0) / originalOrderSize;
    if (stateCallback !== null) {
      stateCallback(Math.max(loadbar, 0));
    }
    position += REQ_BATCH_SIZE;
  }
}

export async function importDriver(oauthToken, data, stateCallback = null) {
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
  return promiseDeliverer(oauthToken, newSetParams, oldSetParams, stateCallback);
}
