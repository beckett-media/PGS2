import { useState } from 'react';
import { Container } from 'react-bootstrap';
import QueryTable from '../components/QueryTable';
import SetInfo from '../components/SetInfo';
import * as sets from '../functions/sets.js';

const intialSelectedSet = "34c5cd0504b4135644ba155a10486d9a";
const initialInputValues = sets.getSetInfo(intialSelectedSet).then((setInfo) => {
    return setInfo;
});

const SearchAndView = () => {
    // SetInfo values
    const [selectedSet, setSelectedSet] = useState(intialSelectedSet);
    const[inputValues, setInputValues] = useState(initialInputValues);

    // Tables states
    // TODO: Retrieve card data in as a result of queries
    const [tableData, setTableData] = useState([
        ['A1', 'B1', 'C1', 'D1'],
        ['A2', 'B2', 'C2', 'D2'],
        ['A3', 'B3', 'C3', 'D3'],
    ]);
    const [tableChanges, setTableChanges] = useState({});

    // Change Handlers
    const handleInputChange = (name, value) => {
        // const { name, value } = e.target;
        setInputValues({
            ...inputValues,
            [name]: value,
        });
        console.log("input", inputValues);
    };
    const handleTableChange = (data, changes) => {
        let tempObj = JSON.parse(JSON.stringify(tableChanges));
        changes?.forEach(([row, prop, oldValue, newValue]) => {
            if (!tempObj[row]) {
                tempObj[row] = {};
            }
            tempObj[row][prop] = newValue;
        })
        setTableChanges(tempObj);
        setTableData(data);
        // delete tempObj;
    }

    return (
        <div className="SearchAndView">
            <h1>Search and View</h1>
            <Container>
                <SetInfo
                    inputValues={inputValues}
                    handleInputChange={handleInputChange}
                />
                <QueryTable
                    data={tableData}
                    columnHeaders={['Header1', 'Header2', 'Header3', 'Header4']}
                    onChange={handleTableChange}
                />
            </Container>
        </div>
    );
}

export default SearchAndView;
