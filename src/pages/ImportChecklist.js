import ImportCsv from '../components/ImportCsv';
import ImportTable from '../components/ImportTable';
import React, { useState } from "react";
import * as item from '../functions/items';

export default function ImportChecklist() {

  const [data, setData] = useState();

  function submitChecklist() {
    item.importDriver(data);
  }

  const [columnValidationStatus, setColumnValidationStatus] = useState()
    return (
      <div>
        <div>
          <ImportCsv
            setData = {setData}
            setColumnValidationStatus = {setColumnValidationStatus}
          />
        </div>
        <div>
          <ImportTable
            data = {data}
            columnValidationStatus = {columnValidationStatus}
          />
        </div>
        <div>
          <button onClick = {submitChecklist}>
            Submit
          </button>
        </div>
      </div> 
    );
}
export default ImportChecklist;
