import Button from "react-bootstrap/Button";
import ImportCsv from "../components/ImportCsv";
import ImportTable from "../components/ImportTable";
import React, { useState } from "react";
import { useContext } from 'react';
import { TokenContext } from '../AppRouter';
import * as item from "../functions/items";

export default function ImportChecklist() {
  const authToken = useContext(TokenContext);

  const [data, setData] = useState();
  const [columnValidationStatus, setColumnValidationStatus] = useState();

  function submitChecklist() {
    item.importDriver(data);
  }

  return (
    <div>
      <div>
        <ImportCsv
          setData={setData}
          setColumnValidationStatus={setColumnValidationStatus}
        />
      </div>
      <div>
        <ImportTable
          data={data}
          columnValidationStatus={columnValidationStatus}
        />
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
