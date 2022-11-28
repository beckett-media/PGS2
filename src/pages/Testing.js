import { useContext, useEffect, useState } from 'react';
import { TokenContext } from '../AppRouter';
import Table from '../components/Table';

const Testing = () => {
  const [rowData, setRowData] = useState([]);
  // Retrieve token from context
  const token = useContext(TokenContext);

  useEffect(() => {
    fetch('https://www.ag-grid.com/example-assets/row-data.json')
      .then((result) => result.json())
      .then((rowData) => setRowData(rowData));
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

      <div className="mt-4">
        <h1>Table demo</h1>

        <Table rowData={rowData} />
      </div>
    </div>
  );
};

export default Testing;
