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
                    hiddenColumns={
                        {
                            columns: [1, 15]
                        }
                    }
                    manualColumnMove={true}
                    multiColumnSorting={true}
                    height="50vh"
                    licenseKey="non-commercial-and-evaluation"
                    contextMenu={['hidden_columns_show', 'hidden_columns_hide']}
                    renderAllRows={false}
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
