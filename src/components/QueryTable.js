import { HotTable } from '@handsontable/react';
import { registerAllModules } from 'handsontable/registry';
import 'handsontable/dist/handsontable.full.min.css';
import { useRef, useEffect } from 'react';

// register Handsontable's modules
registerAllModules();

const QueryTable = ({ data, columnHeaders, onChange, height }) => {
    const hotRef = useRef(null);

    useEffect(()=>{
        console.log(data, 'daata')
    }, [data])
    const handleChange = (changes) => {
        if (hotRef.current) {
            const hot = hotRef.current.hotInstance;
            let tableData = hot.getData();
            onChange(tableData, changes);
        }
    }

    return (<>
        {data ?
            <HotTable
                ref={hotRef}
                data={data}
                rowHeaders={true}
                colHeaders={columnHeaders}
                hiddenColumns={
                    {
                        columns: [1, 5, 15, 24, 25]
                    }
                }
                manualColumnMove={true}
                multiColumnSorting={true}
                height={height}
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
            : <div className="h-100 w-100" style={{"backgroundColor":"#888888"}}><p>Loading data</p></div>}
    </>
    );
};

export default QueryTable;
