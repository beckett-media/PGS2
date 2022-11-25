const ontologyRID = 'ri.ontology.main.ontology.b034a691-27e9-4959-9bcc-bc99b1552c97';
const bearerToken = process.env.REACT_APP_PGS_BEARER_TOKEN;
const headers = {
  'Content-Type': 'application/json',
  Authorization: `Bearer ${bearerToken}`,
};
const corsProxy = 'https://cors-pgs.herokuapp.com/';
const urlBase = `${corsProxy}https://beckett.palantirfoundry.com/api/v1/ontologies/${ontologyRID}`;

const VALIDATION_STATUSES = {
  validated: '1',
  devalidated: '2',
  unseen: '3',
  autovalidated: '4',
};

async function fetchCall(url, method, headers, body) {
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

export async function getPricesRaw(nextPageToken = null) {
  const url = urlBase + '/objects/RegularPricesRaw';
  return callAPI('GET', url, nextPageToken);
}

export async function getPricesRawCoin(nextPageToken = null) {
  const url = urlBase + '/objects/RegularPricesRawCoin';
  return callAPI('GET', url, nextPageToken);
}

export async function getAllEbayLinks(nextPageToken = null) {
  const url = urlBase + '/objects/EbayParserSuggestedEbayLinks';
  return callAPI('GET', url, nextPageToken);
}

/**
 * Returns all eBay links that have been validated.
 * If autoValidAccepted is true, it will also return links
 * that have been auto validated.
 * @param { boolean } autoValidAccepted
 * @param { string } nextPageToken
 */
export async function getValidatedEbayLinks(autoValidAccepted = false, nextPageToken = null) {
  let url = urlBase + `/objects/EbayParserSuggestedEbayLinks?p.validated.eq=${VALIDATION_STATUSES.validated}`;
  if (autoValidAccepted) {
    url += `?p.validated.eq=${VALIDATION_STATUSES.autovalidated}`;
  }
  return callAPI('GET', url, nextPageToken);
}

/**
 * Returns all ebay links that have not been validated.
 * If autoValidAccepted is true, it will also return links
 * that have been auto validated.
 * If deValidatedAccepted is true, it will also return links
 * that have been de-validated.
 * @param { boolean } deValidatedAccepted
 * @param { boolean } autoValidAccepted
 * @param { string } nextPageToken
 */
export async function getUnvalidatedEbayLinks(
  autoValidAccepted = false,
  deValidatedAccepted = false,
  nextPageToken = null
) {
  let url = urlBase + `/objects/EbayParserSuggestedEbayLinks?p.validated.eq=${VALIDATION_STATUSES.unseen}`;
  if (deValidatedAccepted) {
    url += `&p.validated.eq=${VALIDATION_STATUSES.devalidated}`;
  }
  if (autoValidAccepted) {
    url += `&p.validated.eq=${VALIDATION_STATUSES.autovalidated}`;
  }
  return callAPI('GET', url, nextPageToken);
}

/**
 * Returns all ebay links that have been de-validated.
 * @param { string } nextPageToken
 */
export async function getDeValidatedEbayLinks(nextPageToken = null) {
  let url = urlBase + `/objects/EbayParserSuggestedEbayLinks?p.validated.eq=${VALIDATION_STATUSES.devalidated}`;
  return callAPI('GET', url, nextPageToken);
}

/**
 * Returns all ebay links for a given item.
 * @param { string } itemID
 * @param { string } nextPageToken
 */
export async function getEbayLinksForItem(itemID, nextPageToken = null) {
  const params = {
    parameters: {
      itemID: itemID,
    },
  };
  const functionRID = 'ri.function-registry.main.function.0518763b-1abf-4604-9246-c254fad1cb3b';
  const version = '2.0.0';
  return apiExecutor(functionRID, version, nextPageToken, JSON.stringify(params)).then((response) => {
    return response['executionResult']['success']['returnValue'];
  });
}

/**
 * Returns all manual validated ebay links for a given item.
 * If autoValidAccepted is true, it will also return links that are auto validated.
 * @param { string } itemID
 * @param { boolean } autoValidatedAccepted
 * @param { string } nextPageToken
 */
export async function getValidatedEbayLinksForItem(itemID, autoValidatedAccepted = false, nextPageToken = null) {
  const params = {
    parameters: {
      itemID: itemID,
      autoValidatedAccepted: autoValidatedAccepted,
    },
  };
  const functionRID = 'ri.function-registry.main.function.b671d045-3e99-49a9-9440-bfee9875b09f';
  const version = '2.0.0';
  return apiExecutor(functionRID, version, nextPageToken, JSON.stringify(params)).then((response) => {
    return response['executionResult']['success']['returnValue'];
  });
}

/**
 * Returns all unseen ebay links for a given item.
 * If autoValidAccepted is true, it will also return links that are auto validated.
 * If deValidatedAccepted is true, it will also return links that are de-validated.
 * @param { string } itemID
 * @param { boolean } autoValidatedAccepted
 * @param { boolean } deValidatedAccepted
 * @param { string } nextPageToken
 */
export async function getUnseenEbayLinksForItem(
  itemID,
  autoValidatedAccepted = false,
  deValidatedAccepted = false,
  nextPageToken = null
) {
  const params = {
    parameters: {
      itemID: itemID,
      autoValidatedAccepted: autoValidatedAccepted,
      deValidatedAccepted: deValidatedAccepted,
    },
  };
  const functionRID = 'ri.function-registry.main.function.91f49877-ef9f-4f59-98ef-3bac098af3ab';
  const version = '2.0.0';
  return apiExecutor(functionRID, version, nextPageToken, JSON.stringify(params)).then((response) => {
    return response['executionResult']['success']['returnValue'];
  });
}

/**
 * Change the validation status of a given ebay link.
 * @param { string } ebayLinkID
 * @param { string } validationStatus
 */
export async function changeEbayLinkValidationStatus(ebayLinkID, validationStatus) {
  const url = urlBase + '/actions/validate-ebay-link/apply';
  const params = {
    parameters: {
      ebay_object: ebayLinkID,
      validation_status: validationStatus,
    },
  };
  return await callAPI('POST', url, null, JSON.stringify(params));
}

/**
 * Change the grade or associated item of a given ebay link.
 * @param { string } ebayLinkID
 * @param { Double } grade
 * @param { string } gradedBy
 * @param { string } itemID
 */
export async function changeEbayLinkGrade(ebayLinkID, grade = null, gradedBy = null, itemID = null) {
  const url = urlBase + '/actions/ebay-update/apply';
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
  return await callAPI('POST', url, null, JSON.stringify(params));
}
