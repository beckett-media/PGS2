import { useState, useEffect } from 'react';
import { Container } from 'react-bootstrap';
import SetSearch from '../components/SetSearch';
import IntesectionSearch from '../components/IntersectionSearch';
import QueryTable from '../components/QueryTable';
import SetInfo from '../components/SetInfo';
import SetResults from '../components/SetResults';
import * as sets from '../functions/sets.js';
import * as item from '../functions/items';

const initialInputValues = {
    "setMagDesc": "",
    "setBookDesc": "",
    "setWebDesc": "",
    "setDefaultDesc": "",
    "setGradedCardDesc": "",
    "setFlags": "",
    "setTypes": "",
    "setManuf": "",
    "setBrand": "",
    "setMCBlurb": "",
    "setReleaseDate": "",
    "setBlurb": ""
}

const SearchAndView = () => {
    // SetInfo values
    const [selectedSet, setSelectedSet] = useState("34c5cd0504b4135644ba155a10486d9a");
    const[inputValues, setInputValues] = useState(initialInputValues);
    // Tables states
    // TODO: Retrieve card data in as a result of queries
    const [tableData, setTableData] = useState();
    const [tableChanges, setTableChanges] = useState({});
    // Set vs Intersection search
    const [setSearch, setSetSearch] = useState(true);
    // Set Results Table
    const [setResultsData, setSetResultsData] = useState("")

    // useEffect(() => {
    //      sets.getSetInfo(selectedSet).then((setInfo) => {
    //         setInputValues(setInfo)
    //     });
    //     item.getItemsFromSetSearch(selectedSet)
    //         .then((viewMainTable) => {
    //             console.log(viewMainTable.executionResult.success.returnValue, 'viewMainTable')
    //             setTableData(viewMainTable.executionResult.success.returnValue)
    //         })
    // }, [selectedSet])
    // Change Handlers
    const handleInputChange = (name, value) => {
        setInputValues({
            ...inputValues,
            [name]: value,
        });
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
        console.log(data, 'data')
        // delete tempObj;
    }
    return (
        <div className="SearchAndView">
            {/* <h1>Search and View</h1> */}
            { setSearch ?
             <Container fluid>
                <SetSearch
                    setSearch={setSearch}
                    setSetSearch={setSetSearch}
                    setSetResultsData = {setSetResultsData}></SetSearch>
                <div className='setInfo'>
                   {setResultsData ? <SetResults 
                                        setInputValues = {setInputValues}
                                        data ={setResultsData}
                                        setTableData={setTableData}></SetResults>: null} 
                    <SetInfo
                        inputValues={inputValues}
                        handleInputChange={handleInputChange}
                    />
                </div>
                <QueryTable
                    data={tableData}
                    columnHeaders={["attributes", "baseItemId", "bookDescription", "cardNum", "cardSize", "cardSort", 
                        "character", "currentHighPrice", "currentLowPrice", "defaultDescription", "eBayCardDescription", "factor", "flags", "genre",
                        "gradedCardDescription", "itemId", "magDescription", "percentage", "playerName", "prop", "publishedHighPrice",
                        "publishedLowPrice", "runPrint", "serial", "setId", "setYear","sports", "teamName", "webDescription", "weight"]}
                    onChange={handleTableChange}
                />
            </Container> :
            // This is where intersection search will be flused out
            <Container>
                <IntesectionSearch
                    setSearch={setSearch}
                    setSetSearch={setSetSearch}>
                </IntesectionSearch>
            </Container> }
        </div>
    );
}

export default SearchAndView;
