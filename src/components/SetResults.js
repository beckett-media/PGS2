import { HotTable } from '@handsontable/react';
import { registerAllModules } from 'handsontable/registry';
import 'handsontable/dist/handsontable.full.min.css';
import { useRef, useState } from 'react';
import Card from 'react-bootstrap/Card';
import ListGroup from 'react-bootstrap/ListGroup';
import Form from 'react-bootstrap/Form';
import { Button } from 'react-bootstrap';
import * as item from '../functions/items';
import * as sets from '../functions/sets.js';

export default function SetResults({ data, setTableData, setInputValues}) {
    const [checked, setChecked] = useState("")

    const handleRadioChange = (e, id) => {
        setChecked(id)
    }

    async function handleSearch(e) {
        e.preventDefault()
        let items = await item.getItemsFromSetSearch(checked)
        let setInfo = await sets.getSetInfo(checked)
        setTableData(items.executionResult.success.returnValue)
        setInputValues(setInfo)
    }

    return (
        <div className="SearchAndView">
            <h3>Set Results</h3>
            {data ?
                <Form onSubmit={handleSearch}>
                    <Card style={{ width: '18rem', maxHeight:"20vh", overflow:"scroll" }}>
                        <ListGroup variant="flush">
                            {data.map(item => {
                            return (  
                                <ListGroup.Item 
                                key={item[2]}
                                >
                                    <Form.Check
                                        checked={item[2] === checked}
                                        type={'radio'}
                                        id={`disabled-default-radio`}
                                        onChange={(e) => handleRadioChange(e, item[2])}
                                />
                                {`${item[0]}, ${item[1]}`}
                            </ListGroup.Item>
                            )
                            })}
                        </ListGroup>
                    </Card>
                    <Button variant="primary" type="submit">
                            Search
                    </Button>
                </Form>
                : null}
        </div>
    );
};