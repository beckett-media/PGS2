import Button from 'react-bootstrap/Button';
import ImportCsv from '../components/ImportCsv';
import ImportTable from '../components/ImportTable';
import React, { useState } from 'react';
import { useContext } from 'react';
import { TokenContext } from '../AppRouter';
import { importDriver } from '../utils/importFunctions';

export default function ImportChecklist() {
  const authToken = useContext(TokenContext);

  const [data, setData] = useState();
  const [columnValidationStatus, setColumnValidationStatus] = useState();

  function submitChecklist() {
    importDriver(authToken, data);
  }

  return (
    <div className="w-75 mx-auto">
      <div>
        <ImportCsv setData={setData} setColumnValidationStatus={setColumnValidationStatus} />
      </div>
      <div>
        <ImportTable data={data} columnValidationStatus={columnValidationStatus} />
      </div>
      {columnValidationStatus?.status ? (
        <div>
          <Button variant="primary" onClick={submitChecklist} className="mt-4">
            Submit
          </Button>
        </div>
      ) : null}
    </div>
  );
}
