const ontologyRID = "ri.ontology.main.ontology.b034a691-27e9-4959-9bcc-bc99b1552c97";
const headers = {
    "Content-Type": "application/json",
    Authorization: "Bearer eyJwbG50ciI6IkZ0ci9SOVJPU25TeXlzOW9pSXZTbVE9PSIsImFsZyI6IkVTMjU2In0.eyJzdWIiOiJnaElWRGwvc1RNMk5SZUF5eXdSQitnPT0iLCJqdGkiOiJOeFYzNnRuOFN1V2UxR1FLci9NMTlnPT0ifQ.Wj0Ce9jVe1a60cvXUyhlS1uxe3MKRYo8Iz5pgPE4_YVim00-cyjJSZhNiB9yxpyd_9nO7eP8xDZukI1GyyyTNA"
};
const urlBase = `https://beckett.palantirfoundry.com/api/v1/ontologies/${ontologyRID}`;

function callAPI(method, url, nextPageToken, body = null) {
    if (nextPageToken) {
        url += `?pageToken=${nextPageToken}`;
    }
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

export async function getPricesRaw(nextPageToken = null) {
    const url = urlBase + "/objects/RegularPricesRaw";
    return await callAPI("GET", url, nextPageToken);
}

export async function getPricesRawCoin(nextPageToken = null) {
    const url = urlBase + "/objects/RegularPricesRawCoin";
    return await callAPI("GET", url, nextPageToken);
}
