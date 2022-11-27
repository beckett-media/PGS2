
import { useState } from 'react';
import { Button, Collapse, Fade, Card, ListGroup, Form, Row,  Col} from 'react-bootstrap';
import * as item from '../functions/items';
import * as sets from '../functions/sets.js';

export default function SetResults({ data, setTableData, setInputValues, setTableDataRecieved}) {
    const [checked, setChecked] = useState("")
    const [hideSetResults, setHideSetResults] = useState(false)
    const handleRadioChange = (e, id) => {
        setChecked(id)
    }
    const handleClick = (e) => {
        setChecked(e.target.id)
    }
    const toggleHideSetResults = (e) => {
        setHideSetResults(!hideSetResults)
    }
    async function handleSearch(e) {
        e.preventDefault()
        let items = await item.getItemsFromSetSearch(checked)
        console.log(items.executionResult.success.returnValue)
        let setInfo = await sets.getSetInfo(checked)
        setTableData(items.executionResult.success.returnValue)
        setInputValues(setInfo)
        setTableDataRecieved(true)
        setHideSetResults(true)
    }

    return (
        <Collapse in={data.length}>
            <Fade in={data.length}>
                <Col style={{
                    width: hideSetResults ? "5vw" : ""
                }}>
                    <Collapse in={!hideSetResults}>
                        <Fade in={!hideSetResults}>
                            <Form onSubmit={handleSearch}>
                                <h3>Set Results</h3>
                                <Card className="mb-2"style={{ maxHeight:"30vh", overflow:"scroll" }}>
                                    <ListGroup variant="flush">
                                        {data.map(item => {
                                        return (  
                                            <ListGroup.Item 
                                            id={item[2]}
                                            key={item[2]}
                                            onClick={handleClick}
                                            
                                            >
                                            <Col className="d-flex"
                                                id={item[2]}>
                                                <Row className={"me-1"}
                                                    id={item[2]}>
                                                    <Form.Check
                                                        checked={item[2] === checked}
                                                        type={'radio'}
                                                        onChange={(e) => handleRadioChange(e, item[2])}
                                                />
                                                </Row>
                                                <Row
                                                id={item[2]}
                                                value={item[2]}>
                                                    {`${item[0]}, ${item[1]}`}
                                                </Row>
                                            </Col>
                                        </ListGroup.Item>
                                        )
                                        })}
                                    </ListGroup>
                                </Card>
                                <Button 
                                    className='m-1'
                                    variant="success" 
                                    type="submit">
                                        Search
                                </Button>
                                <Button 
                                    variant='outline-secondary'
                                    onClick={toggleHideSetResults}>
                                    Minimize
                                </Button>
                            </Form>
                        </Fade>
                    </Collapse>
                    <Collapse in={hideSetResults}>
                        <Fade in={hideSetResults}>
                            <Button 
                                variant='outline-secondary'
                                onClick={toggleHideSetResults}
                                size="sm">
                                Expand
                            </Button>
                        </Fade>
                    </Collapse>
                </Col>
            </Fade>
        </Collapse>
    );
};