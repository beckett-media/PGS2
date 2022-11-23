const ontologyRID = "ri.ontology.main.ontology.b034a691-27e9-4959-9bcc-bc99b1552c97";
const bearerToken = process.env.REACT_APP_PGS_BEARER_TOKEN;
const headers = {
    "Content-Type": "application/json",
    "Authorization": `Bearer ${bearerToken}`
};
const corsProxy = "https://cors-pgs.herokuapp.com/"
const urlBase = `${corsProxy}https://beckett.palantirfoundry.com/api/v1/ontologies/${ontologyRID}`;

const categoryToID = {
    'soccer': 364957,
    'australian rules fb': 687027,
    'basketball': 185226,
    'boxing': 367265,
    'miscsports': 485146,
    'non-sports': 468286,
    'tennis': 364955,
    'baseball': 185223,
    'racing': 186450,
    'rugby': 681114,
    'hockey': 185225,
    'golf': 186451,
    'multisport': 367307,
    'wrestling': 364956,
    'cricket': 681113,
    'mma': 475770,
    'figurines': 366837,
    'pokemon': 477173,
    'football': 185224
}

async function fetchCall(url, method, headers, body) {
    return fetch(url, {
        method: method,
        headers: headers,
        body: body
    }).then(response => {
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
    return fetchCall(urlExecutor, "POST", headers, body);
}

export async function getItemsSet(nextPageToken = null) {
    const url = urlBase + "/objects/RegularItemsSet";
    return await callAPI("GET", url, nextPageToken);
}

export async function getSetTypesInfo(nextPageToken = null) {
    const url = urlBase + "/objects/RegularSetTypesInfo";
    return await callAPI("GET", url, nextPageToken);
}

export async function getSetInfo(setID) {
    const params = {"parameters": {"currSetID": setID}};
    const functionRID = "ri.function-registry.main.function.4193935e-a63e-4f79-a6b6-246192f0b75e";
    const version = "4.3.4";
    return apiExecutor(functionRID, version, null, JSON.stringify(params)).then(data => {
        let dataArray = data["executionResult"]["success"]["returnValue"];
        return Object.assign({}, ...dataArray.map(attr => ({[attr["key"]]: attr["value"]})));
    });
}

export async function getStaticGroups() {
    const params = {"parameters": {}};
    const functionRID = "ri.function-registry.main.function.0a0cd42c-39b8-4568-859b-6f793fbe72d0";
    const version = "4.3.5";
    return apiExecutor(functionRID, version, null, JSON.stringify(params)).then(data => {
        let dataArray = data["executionResult"]["success"]["returnValue"];
        return Object.assign({}, ...dataArray.map(attr => ({[attr["key"]]: attr["value"]})));
    });
}

export async function getSets(keywordParam, yearParam, categoryParm) {
    const params = {"parameters": {"keywordParam": keywordParam, "yearParam": yearParam, "categoryID": categoryParm}};
    const functionRID = "ri.function-registry.main.function.8b5e5d85-96c9-4b0b-a6ee-09d35610f534";
    const version = "4.3.6";
    return apiExecutor(functionRID, version, null, JSON.stringify(params)).then(data => {
        return data["executionResult"]["success"]["returnValue"];
    });
}
