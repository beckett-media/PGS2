import React from 'react';
import { HotTable } from '@handsontable/react';
import { registerAllModules } from 'handsontable/registry';
import 'handsontable/dist/handsontable.full.min.css';

// register Handsontable's modules
registerAllModules();

export default function ImportTable({ data, columnValidationStatus }) {
  return (
    <div>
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
