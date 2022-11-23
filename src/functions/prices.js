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

export async function getPricesRaw(nextPageToken = null) {
    const url = urlBase + "/objects/RegularPricesRaw";
    return await callAPI("GET", url, nextPageToken);
}

export async function getPricesRawCoin(nextPageToken = null) {
    const url = urlBase + "/objects/RegularPricesRawCoin";
    return await callAPI("GET", url, nextPageToken);
}
