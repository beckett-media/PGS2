import { useEffect } from "react";
import { HotTable } from '@handsontable/react';
import { registerAllModules } from 'handsontable/registry';
import 'handsontable/dist/handsontable.full.min.css';

// register Handsontable's modules
registerAllModules();

export default function ImportTable( {data, columnValidationStatus}) {
    function conditionalHotTable() {
        if(columnValidationStatus?.status) {
            return (
                <HotTable
                    data={data.slice(1)}
                    rowHeaders={true}
                    colHeaders={data[0]}
                    multiColumnSorting={true}
                    height="1000"
                    licenseKey="non-commercial-and-evaluation"
                    renderAllRows={false}
                    readOnly={true}
                />
            )
        } else {
            return (
                <div>
                    {columnValidationStatus?.reason}
                </div>
            )
        }
    }
  return (
    conditionalHotTable()
  );
};
