import { useState, useEffect } from 'react';
import { Container } from 'react-bootstrap';
import SetSearch from '../components/SetSearch';
import IntersectionSearch from '../components/IntersectionSearch';
import QueryTable from '../components/QueryTable';
import SetInfo from '../components/SetInfo';
import SetResults from '../components/SetResults';
import * as sets from '../functions/sets.js';
import * as item from '../functions/items';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import { useContext } from 'react';
import { TokenContext } from '../AppRouter';
import Card from 'react-bootstrap/Card';

const initialInputValues = {
    setMagDesc: '',
    setBookDesc: '',
    setWebDesc: '',
    setDefaultDesc: '',
    setGradedCardDesc: '',
    setFlags: '',
    setTypes: '',
    setManuf: '',
    setBrand: '',
    setMCBlurb: '',
    setReleaseDate: '',
    setBlurb: '',
};

const SearchAndView = () => {
    // SetInfo values
    const [inputValues, setInputValues] = useState(initialInputValues);
    // Tables states
    // TODO: Retrieve card data in as a result of queries
    const [tableData, setTableData] = useState();
    const [tableChanges, setTableChanges] = useState({});
    // Set vs Intersection search
    const [setSearch, setSetSearch] = useState(true);
    // Set Results Table
    const [setResultsData, setSetResultsData] = useState('');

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
        <div className="SearchAndView d-flex flex-grow-1" style={{"flex-direction":"column"}}>
            {setSearch ?
                <div className='d-flex flex-grow-1' style={{"flex-direction":"column"}}>
                    <Row>
                        <SetSearch
                            setSearch={setSearch}
                            setSetSearch={setSetSearch}
                            setSetResultsData={setSetResultsData}></SetSearch>
                    </Row>
                    <Row>
                        <div className='setInfo'>
                            {setResultsData ? <>
                                <SetResults
                                    setInputValues={setInputValues}
                                    data={setResultsData}
                                    setTableData={setTableData}></SetResults>
                                <SetInfo
                                    inputValues={inputValues}
                                    handleInputChange={handleInputChange}></SetInfo>
                            </> : null}
                        </div>
                    </Row>
                    <Row>
                        {tableData ? <QueryTable
                            data={tableData}
                            columnHeaders={["attributes", "baseItemId", "bookDescription", "cardNum", "cardSize", "cardSort", 
                                "character", "currentHighPrice", "currentLowPrice", "defaultDescription", "eBayCardDescription", "factor", "flags", "genre",
                                "gradedCardDescription", "itemId", "magDescription", "percentage", "playerName", "prop", "publishedHighPrice",
                                "publishedLowPrice", "runPrint", "serial", "setId", "setYear","sports", "teamName", "webDescription", "weight"]}
                            onChange={handleTableChange}
                            height={"50vh"}
                        /> : null}
                    </Row>
                </div> :
                <IntersectionSearch
                    setSearch={setSearch}
                    setSetSearch={setSetSearch}>
                </IntersectionSearch>
            }
        </div >
    );
}

export default SearchAndView;
