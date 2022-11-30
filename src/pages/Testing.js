import { useContext, useEffect, useState } from 'react';
import { TokenContext } from '../AppRouter';
import PricingGrid from '../components/PricingGrid';

const Testing = () => {
  const [rowData, setRowData] = useState([]);
  const token = useContext(TokenContext);

  useEffect(() => {
    fetch('https://www.ag-grid.com/example-assets/row-data.json')
      .then((result) => result.json())
      .then((rowData) => {
        setRowData(rowData.map((row) => Object.keys(row).map((key) => row[key])));
      });
  }, []);

  console.log('Token:', token);
  return (
    <div className="Testing w-75 mx-auto">
      <h1>Testing</h1>
      <p>{token ? token.access_token : 'No oauth Token'}</p>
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
