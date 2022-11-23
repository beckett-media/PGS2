import { HotTable } from '@handsontable/react';
import { registerAllModules } from 'handsontable/registry';
import 'handsontable/dist/handsontable.full.min.css';
import { useRef } from 'react';

// register Handsontable's modules
registerAllModules();

export default function SetResults({ data}) {
    const hotRef = useRef(null);


    // const handleChange = (changes) => {
    //     if (hotRef.current) {
    //         const hot = hotRef.current.hotInstance;
    //         let tableData = hot.getData();
    //         onChange(tableData, changes);
    //     }
    // }

    return (
        <div className="SearchAndView">
            <h3>Set Results</h3>
            {data ?
                <HotTable
                    ref={hotRef}
                    data={data}
                    rowHeaders={true}
                    colHeaders={['Year', "Name"]}
                    hiddenColumns={
                        {
                            columns: [2]
                        }
                    }
                    selectionMode= 'single'
                    height="50vh"
                    renderAllRows={false}
                    licenseKey="non-commercial-and-evaluation"
                    width={"30vw"}
                />
                : null}
        </div>
    );
};