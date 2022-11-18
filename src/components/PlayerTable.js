import { useEffect } from "react";
import { HotTable } from '@handsontable/react';
import { registerAllModules } from 'handsontable/registry';
import 'handsontable/dist/handsontable.full.min.css';

// register Handsontable's modules
registerAllModules();

export default function PlayerTable( {data, columnValidationStatus}) {
    function conditionalHotTable() {
        return (
            <HotTable
                data={data}
                rowHeaders={true}
                colHeaders={['Players']}
                multiColumnSorting={true}
                height="1000"
                licenseKey="non-commercial-and-evaluation"
                renderAllRows={false}
                readOnly={true}
            />
        )
    }
  return (
    conditionalHotTable()
  );
};
