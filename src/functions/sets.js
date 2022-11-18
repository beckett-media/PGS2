const ontologyRID = "ri.ontology.main.ontology.b034a691-27e9-4959-9bcc-bc99b1552c97";
const bearerToken = process.env.REACT_APP_PGS_BEARER_TOKEN;
const headers = {
    "Content-Type": "application/json",
    "Authorization": `Bearer ${bearerToken}`
};
const corsProxy = "https://cors-pgs.herokuapp.com/"
const urlBase = `${corsProxy}https://beckett.palantirfoundry.com/api/v1/ontologies/${ontologyRID}`;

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
