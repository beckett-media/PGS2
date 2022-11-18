import { HotTable } from '@handsontable/react';
import { registerAllModules } from 'handsontable/registry';
import 'handsontable/dist/handsontable.full.min.css';
import { useRef } from 'react';

// register Handsontable's modules
registerAllModules();

const QueryTable = ({ data, columnHeaders, onChange }) => {
    const hotRef = useRef(null);


    const handleChange = (changes) => {
        if (hotRef.current) {
            const hot = hotRef.current.hotInstance;
            let tableData = hot.getData();
            onChange(tableData, changes);
        }
    }

    return (
        <div className="SearchAndView">
            <h3>Items</h3>
            {data ?
                <HotTable
                    ref={hotRef}
                    data={data}
                    rowHeaders={true}
                    colHeaders={columnHeaders}
                    // hiddenColumns={
                    //     {
                    //         columns: [0]
                    //     }
                    // }
                    multiColumnSorting={true}
                    height="1000"
                    licenseKey="non-commercial-and-evaluation"
                    renderAllRows={false}
                    // columns={[
                    //     { data: 0 },
                    //     // skip the second column
                    //     { data: 2 },
                    //     { data: 3 }
                    // ]}
                    // TODO: Format altered cells differently, remove formatting on submission to Foundry
                    // cell={[
                    //     {
                    //         row: 0,
                    //         col: 0,
                    //         className: 'custom-cell',
                    //     }
                    // ]}

                    afterChange={(changes, source) => {
                        if (source === "edit") {
                            handleChange(changes)
                        }
                    }}
                />
                : null}
        </div>
    );
};

export default QueryTable;
