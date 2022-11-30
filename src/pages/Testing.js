import { useContext, useEffect, useState } from 'react';
import { Button } from 'react-bootstrap';
import { TokenContext } from '../AppRouter';
import PricingGrid from '../components/PricingGrid';
import * as API from '../services/API';

const Testing = () => {
  const [rowData, setRowData] = useState([]);
  const token = useContext(TokenContext);

  // useEffect(() => {
  //   fetch('https://www.ag-grid.com/example-assets/row-data.json')
  //     .then((result) => result.json())
  //     .then((rowData) => {
  //       setRowData(rowData.map((row) => Object.keys(row).map((key) => row[key])));
  //     });
  // }, []);

  const testFunctions = () => {
    API.getItemsBase(token).then((value) => {
      console.log('getItemsBase', value);
    });
    API.getViewMainTable(token).then((value) => {
      console.log('getViewMainTable', value);
    });
    API.getItemsSportsCard(token).then((value) => {
      console.log('getItemsSportsCard', value);
    });
    API.getItemsSet(token).then((value) => {
      console.log('getItemsSet', value);
    });
    API.getSetTypesInfo(token).then((value) => {
      console.log('getSetTypesInfo', value);
    });
    API.getPricesRaw(token).then((value) => {
      console.log('getPricesRaw', value);
    });
    API.getPricesRawCoin(token).then((value) => {
      console.log('getPricesRawCoin', value);
    });
    API.getAllEbayLinks(token).then((value) => {
      console.log('getAllEbayLinks', value);
    });
    API.getTeamsBasedOnTeamName(token, 'yankees').then((value) => {
      console.log('getTeamsBasedOnTeamName', value);
    });
    API.getPlayersBasedOnPlayerName(token, 'derek jeter').then((value) => {
      console.log('getPlayersBasedOnPlayerName', value);
    });
    API.getPlayersBasedOnTeamName(token, 'yankees').then((value) => {
      console.log('getPlayersBasedOnTeamName', value);
    });
    API.getTeamsBasedOnPlayerName(token, 'derek jeter').then((value) => {
      console.log('getTeamsBasedOnPlayerName', value);
    });
    API.getItemsFromSetSearch(token, 'f98eb735e206fed8a6578ff7cc84ddba').then((value) => {
      console.log('getItemsFromSetSearch', value);
    });
    API.getSetInfo(token, 'f98eb735e206fed8a6578ff7cc84ddba').then((value) => {
      console.log('getSetInfo', value);
    });
    API.getStaticGroups(token).then((value) => {
      console.log('getStaticGroups', value);
    });
    API.getSets(token, 'Topps', '2020', 185223).then((value) => {
      console.log('getSets', value);
    });
    API.getManuallyValidatedEbayLinks(token).then((value) => {
      console.log('getManuallyValidatedEbayLinks', value);
    });
    API.getAllValidatedEbayLinks(token).then((value) => {
      console.log('getAllValidatedEbayLinks', value);
    });
    API.getUnseenEbayLinks(token).then((value) => {
      console.log('getUnseenEbayLinks', value);
    });
    API.getDeValidatedEbayLinks(token).then((value) => {
      console.log('getDeValidatedEbayLinks', value);
    });
    API.getEbayLinksForItem(token, '04e31be3ee227fb9da74970855f3ad90').then((value) => {
      console.log('getEbayLinksForItem', value);
    });
    API.getValidatedEbayLinksForItem(token, '04e31be3ee227fb9da74970855f3ad90').then((value) => {
      console.log('getValidatedEbayLinksForItem', value);
    });
    API.getUnseenEbayLinksForItem(token, '04e31be3ee227fb9da74970855f3ad90').then((value) => {
      console.log('getUnseenEbayLinksForItem', value);
    });
    API.getBatchEbayLinksForItems(token, ['04e31be3ee227fb9da74970855f3ad90', 'ddc8c928f89da8898ccd92798bf43807']).then(
      (value) => {
        console.log('getBatchEbayLinksForItems', value);
      }
    );
    API.getBatchValidatedEbayLinksForItems(
      token,
      ['04e31be3ee227fb9da74970855f3ad90', 'ddc8c928f89da8898ccd92798bf43807'],
      false
    ).then((value) => {
      console.log('getBatchValidatedEbayLinksForItems', value);
    });
    API.getBatchUnseenEbayLinksForItems(
      token,
      ['04e31be3ee227fb9da74970855f3ad90', 'ddc8c928f89da8898ccd92798bf43807'],
      false,
      false
    ).then((value) => {
      console.log('getBatchUnseenEbayLinksForItems', value);
    });
    API.getAlternateEbayLinks(token, '000599fead70414dbb47c7ffc923a3bb').then((value) => {
      console.log('getAlternateEbayLinks', value);
    });
    // API.(token).then(value => {
    //   console.log('', value);
    // });
    // API.(token).then(value => {
    //   console.log('', value);
    // });
    // API.(token).then(value => {
    //   console.log('', value);
    // });
  };

  console.log('Token:', token);
  return (
    <div className="Testing w-75 mx-auto">
      <h1>Testing</h1>
      <Button onClick={testFunctions}>Test API calls</Button>
      <p>{process.env.REACT_APP_PGS_BEARER_TOKEN ? process.env.REACT_APP_PGS_BEARER_TOKEN : 'No Bearer Token'}</p>
      {[...Array(10).keys()].map((_, val) => {
        return <span key={val}> {val} </span>;
      })}

      <div className="mt-4" style={{ height: 500 }}>
        <h1>Table demo</h1>

        {rowData && rowData.length > 0 ? (
          <PricingGrid
            data={rowData}
            columnHeaders={['make', 'model', 'price']}
            hiddenHeaders={[]}
            columnHeaderOrders={[]}
          />
        ) : null}
      </div>
    </div>
  );
};

export default Testing;
