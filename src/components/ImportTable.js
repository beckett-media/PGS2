import React, { useEffect, useState } from "react";
import { HotTable } from "@handsontable/react";
import { registerAllModules } from "handsontable/registry";
import "handsontable/dist/handsontable.full.min.css";
import Alert from "react-bootstrap/Alert";
import Fade from 'react-bootstrap/Fade';

// register Handsontable's modules
registerAllModules();

export default function ImportTable({ data, columnValidationStatus }) {
  const [show, setShow] = useState(true);

  useEffect(() => {
    setShow(true);
  }, [columnValidationStatus]);

  return (
    <div>
      {!columnValidationStatus || !show ? null : columnValidationStatus.status ? (
        <Alert
          variant="success"
          onClose={() => setShow(false)}
          dismissible
        >
          CSV is validated successfully
        </Alert>
      ) : (
        <Alert variant="danger" onClose={() => setShow(false)} dismissible>
          <Alert.Heading>CSV is in wrong format!</Alert.Heading>
          <p>{columnValidationStatus.reason}</p>
        </Alert>
      )}

      {columnValidationStatus?.status ? (
        <HotTable
          data={data.slice(1)}
          rowHeaders={true}
          colHeaders={data[0]}
          multiColumnSorting={true}
          height="auto"
          licenseKey="non-commercial-and-evaluation"
          renderAllRows={false}
          readOnly={true}
        />
      ) : null}
    </div>
  );
}
