import React, { useState } from 'react';
import { Button, ButtonGroup, ListGroup, ListGroupItem } from 'react-bootstrap';
import Card from 'react-bootstrap/Card';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Table from 'react-bootstrap/Table';
import Modal from 'react-bootstrap/Modal';
import { Form, Dropdown, InputGroup } from "react-bootstrap";
import DatePicker from 'react-datepicker';
import SearchableDropdown from "../components/SearchableDropdown";

const ParserValidation = ({ login }) => {
    let categories = [
        [687027, "Australian Rules FB"],
        [185223, "Baseball"],
        [185226, "Basketball"],
        [367265, "Boxing"],
        [681113, "Cricket"],
        [366837, "Figurines"],
        [185224, "Football"],
        [687030, "Funko"],
        [186451, "Golf"],
        [185225, "Hockey"],
        [485146, "MiscSports"],
        [475770, "MMA"],
        [367307, "Multisport"],
        [468286, "Non-Sports"],
        [477173, "Pokemon"],
        [186450, "Racing"],
        [681114, "Rugby"],
        [364957, "Soccer"],
        [364955, "Tennis"],
        [364956, "Wrestling"]
    ].sort((a, b) => (a[1] > b[1]) ? 1 : ((b[1] > a[1]) ? -1 : 0))

    const [show, setShow] = useState(false);

    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);

    return (

        <div className="SearchAndView d-flex flex-grow-1 w-75 mx-auto" style={{ "flexDirection": "column" }}>
            <Modal show={show} onHide={handleClose}>
                <Modal.Header closeButton>
                    <Modal.Title>Edit eBay Parser Match</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <p>Listing Text: Big Topps 81 Card #34 Derek J.</p>
                    <Form.Label>Select match:</Form.Label>
                    <Form.Control />
                    <Form.Text>

                    </Form.Text>
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={handleClose}>
                        Close
                    </Button>
                    <Button variant="primary" onClick={handleClose}>
                        Save Changes
                    </Button>
                </Modal.Footer>
            </Modal>
            <Card className="mx-auto mt-5">
                <Card.Header>
                    eBay Parser Validation
                </Card.Header>
                <Card.Body>
                    <Row className="mb-3">
                        <Col>
                            <InputGroup>
                                {/* <InputGroup.Text>Category</InputGroup.Text> */}
                                <SearchableDropdown
                                    value={{ name: 'Category', id: 0 }}
                                    handleValueChange={(e) => {/*fill me*/ }}
                                    possibleValues={
                                        categories
                                            ? categories.map((category) => {
                                                return { name: category[1], id: category[0] };
                                            })
                                            : ['']
                                    }
                                />
                            </InputGroup>
                        </Col>
                        <Col>
                            Filter Start Date:
                            <DatePicker
                                onChange={(date) => {/*fill me*/ }}
                            />
                        </Col>
                        <Col>
                            Filter End Date:
                            <DatePicker
                                onChange={(date) => {/*fill me*/ }}
                            />
                        </Col>
                    </Row>
                    <Row>
                        <Table striped bordered hover size="sm">
                            <thead>
                                <tr>
                                    <th>Listing Name</th>
                                    <th>Matched PGS Catalog Item</th>
                                    <th>Date</th>
                                    <th>Sport</th>
                                    <th>Controls</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>Big Topps 81 Card #34 Derek J.</td>
                                    <td>Topps 1981 Derek Jeter #34</td>
                                    <td>11/11/11</td>
                                    <td>Baseball</td>
                                    <td>
                                        <ButtonGroup>
                                            <Button variant="success">Approve</Button>
                                            <Button variant="warning">Reject</Button>
                                            <Button variant="secondary" onClick={handleShow}>Edit</Button>
                                        </ButtonGroup>
                                    </td>
                                </tr>
                                <tr>
                                    <td>Big Topps 81 Card #34 Derek J.</td>
                                    <td>Topps 1981 Derek Jeter #34</td>
                                    <td>11/11/11</td>
                                    <td>Baseball</td>
                                    <td>
                                        <ButtonGroup>
                                            <Button variant="success">Approve</Button>
                                            <Button variant="warning">Reject</Button>
                                            <Button variant="secondary" onClick={handleShow}>Edit</Button>
                                        </ButtonGroup>
                                    </td>
                                </tr>
                                <tr>
                                    <td>Big Topps 81 Card #34 Derek J.</td>
                                    <td>Topps 1981 Derek Jeter #34</td>
                                    <td>11/11/11</td>
                                    <td>Baseball</td>
                                    <td>
                                        <ButtonGroup>
                                            <Button variant="success">Approve</Button>
                                            <Button variant="warning">Reject</Button>
                                            <Button variant="secondary" onClick={handleShow}>Edit</Button>
                                        </ButtonGroup>
                                    </td>
                                </tr>
                                <tr>
                                    <td>Big Topps 81 Card #34 Derek J.</td>
                                    <td>Topps 1981 Derek Jeter #34</td>
                                    <td>11/11/11</td>
                                    <td>Baseball</td>
                                    <td>
                                        <ButtonGroup>
                                            <Button variant="success">Approve</Button>
                                            <Button variant="warning">Reject</Button>
                                            <Button variant="secondary" onClick={handleShow}>Edit</Button>
                                        </ButtonGroup>
                                    </td>
                                </tr>
                                <tr>
                                    <td>Big Topps 81 Card #34 Derek J.</td>
                                    <td>Topps 1981 Derek Jeter #34</td>
                                    <td>11/11/11</td>
                                    <td>Baseball</td>
                                    <td>
                                        <ButtonGroup>
                                            <Button variant="success">Approve</Button>
                                            <Button variant="warning">Reject</Button>
                                            <Button variant="secondary" onClick={handleShow}>Edit</Button>
                                        </ButtonGroup>
                                    </td>
                                </tr>
                                <tr>
                                    <td>Big Topps 81 Card #34 Derek J.</td>
                                    <td>Topps 1981 Derek Jeter #34</td>
                                    <td>11/11/11</td>
                                    <td>Baseball</td>
                                    <td>
                                        <ButtonGroup>
                                            <Button variant="success">Approve</Button>
                                            <Button variant="warning">Reject</Button>
                                            <Button variant="secondary" onClick={handleShow}>Edit</Button>
                                        </ButtonGroup>
                                    </td>
                                </tr>
                                <tr>
                                    <td>Big Topps 81 Card #34 Derek J.</td>
                                    <td>Topps 1981 Derek Jeter #34</td>
                                    <td>11/11/11</td>
                                    <td>Baseball</td>
                                    <td>
                                        <ButtonGroup>
                                            <Button variant="success">Approve</Button>
                                            <Button variant="warning">Reject</Button>
                                            <Button variant="secondary" onClick={handleShow}>Edit</Button>
                                        </ButtonGroup>
                                    </td>
                                </tr>
                            </tbody>
                        </Table>
                    </Row>
                    <Row>
                        <Button variant="outline-secondary" className="w-100">More</Button>
                    </Row>
                </Card.Body>
            </Card>

        </div>
    );
};

export default ParserValidation;
