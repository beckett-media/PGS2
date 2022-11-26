import { useEffect, useState } from "react";
import SetIntersectionDropdown from "./SetIntersectionDropdown";
import { Form, Dropdown, Button, InputGroup } from "react-bootstrap";
import SearchableDropdown from "./SearchableDropdown";
import * as item from '../functions/items';
import * as sets from '../functions/sets.js';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Card from 'react-bootstrap/Card';
import { Container } from 'react-bootstrap';
const initialInputValues = {
    setName: "",
    setYear: "",
    setCategory: "Baseball"
}
export default function SetSearch({ setSearch, setSetSearch, setSetResultsData }) {
    const [inputValues, setInputValues] = useState(initialInputValues);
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
    ].sort((a,b) => (a[1] > b[1]) ? 1 : ((b[1] > a[1]) ? -1 : 0))

    const handleInputChange = (name, value) => {
        setInputValues({
            ...inputValues,
            [name]: value,
        });
    };

    async function handleSubmit(e) {
        e.preventDefault()
        let searchResults = await sets.getSets(inputValues.setName, inputValues.setYear, inputValues.setCategory.id)
        setSetResultsData(searchResults)
    }

    return (
        <>
        <div className="w-75 mx-auto mt-5">
            <Card>
                <Card.Body>
                    <Row className="mb-3">
                        <Col md={1}>
                            <SetIntersectionDropdown
                                setSearch={setSearch}
                                setSetSearch={setSetSearch}></SetIntersectionDropdown>
                        </Col>
                    </Row>
                    <Row>
                        <Col>
                            <Form onSubmit={handleSubmit}>
                                <InputGroup >
                                    <InputGroup.Text>Set Name</InputGroup.Text>
                                    <Form.Control
                                        type="text"
                                        placeholder="Enter Set Name"
                                        aria-label="Set Name"
                                        aria-describedby="set-name"
                                        name='setName'
                                        value={inputValues.setName}
                                        onChange={e => { handleInputChange('setName', e.target.value) }} />
                                    <InputGroup.Text>Set Year</InputGroup.Text>
                                    <Form.Control
                                        type="text"
                                        placeholder="Enter Set Year"
                                        aria-label="Set year"
                                        aria-describedby="set-year"
                                        name='setYear'
                                        value={inputValues.setYear}
                                        onChange={e => { handleInputChange('setYear', e.target.value) }} />
                                    <InputGroup.Text>Category</InputGroup.Text>
                                    <SearchableDropdown
                                        value={inputValues.setCategory}
                                        handleValueChange={e => { handleInputChange("setCategory", e) }}
                                        possibleValues={
                                            categories ? categories.map(category => {
                                                return { name: category[1], id: category[0] }
                                            }) : [""]
                                        }
                                    />
                                    <Button variant="primary" type="submit">
                                        Search
                                    </Button>
                                </InputGroup>
                            </Form>
                        </Col>
                    </Row>
                </Card.Body>
            </Card>
        </div>
        </>
    );
};


