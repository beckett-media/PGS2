import React from "react";
import Papa from "papaparse";
import columnValidation from "../utils/columnValidation";
export default function ImportCsv( {setData, setColumnValidationStatus} ) {
    const handleOnChange = (e) => {
            const files = e.target.files;
            if (files) {
                Papa.parse(files[0], {
                complete: function(results) {
                    let columnsValidated = columnValidation(results.data[0])
                    if(columnsValidated.status){
                        setData(results.data)
                        setColumnValidationStatus(columnsValidated)
                    }else {
                        setData("")
                        setColumnValidationStatus(columnsValidated)
                    }
                }}
                )
            }
    };
    return (
        <div style={{ textAlign: "center" }}>
            <input
                type="file"
                accept=".csv"
                onChange={(e) => handleOnChange(e) }
            />
        </div>
    );
}