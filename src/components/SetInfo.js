import React, { useState, useEffect } from 'react';
import { Container, Row, Col, InputGroup, Form, Dropdown } from "react-bootstrap";
import DatePicker from "react-datepicker";
import SearchableDropdown from './SearchableDropdown';
import * as sets from '../functions/sets.js';

const SetInfo = ({ inputValues, handleInputChange }) => {
    const [staticSetInfo, setStaticSetInfo] = useState("")
    useEffect(() => {
        const getStaticSetInfo = async () => {
            const staticSetInfoPromise = await sets.getStaticGroups()
            setStaticSetInfo(staticSetInfoPromise)
        }
        getStaticSetInfo()
    }, [])
    return (
        <>
         <Container className={"m-5 d-flex flex-column"}>
                <h3 className={"align-self-center"}>Set Info</h3>
                <Row>
                    <Col>
                        <InputGroup className="mb-3">
                            <InputGroup.Text id="set-mag-desc">Mag Desc</InputGroup.Text>
                            <Form.Control
                                placeholder="Mag Description"
                                aria-label="Mag Description"
                                aria-describedby="set-mag-desc"
                                name='setMagDesc'
                                value={inputValues.setMagDesc}
                                onChange={e => { handleInputChange('setMagDesc', e.target.value) }}
                            />
                        </InputGroup>
                        <InputGroup className="mb-3">
                            <InputGroup.Text id="set-book-desc">Book Desc</InputGroup.Text>
                            <Form.Control
                                placeholder="Book Description"
                                aria-label="Book Description"
                                aria-describedby="set-book-desc"
                                name='setBookDesc'
                                value={inputValues.setBookDesc}
                                onChange={e => { handleInputChange('setBookDesc', e.target.value) }}
                            />
                        </InputGroup>
                        <InputGroup className="mb-3">
                            <InputGroup.Text id="set-web-desc">Web Desc</InputGroup.Text>
                            <Form.Control
                                placeholder="Web Description"
                                aria-label="Web Description"
                                aria-describedby="set-web-desc"
                                name='setWebDesc'
                                value={inputValues.setWebDesc}
                                onChange={e => { handleInputChange('setWebDesc', e.target.value) }}
                            />
                        </InputGroup>
                    </Col>
                    <Col>
                        <InputGroup className="mb-3">
                            <InputGroup.Text id="set-default-desc">Default Desc</InputGroup.Text>
                            <Form.Control
                                placeholder="Default Description"
                                aria-label="Default Description"
                                aria-describedby="set-default-desc"
                                name='setDefaultDesc'
                                value={inputValues.setDefaultDesc}
                                onChange={e => { handleInputChange('setDefaultDesc', e.target.value) }}
                            />
                        </InputGroup>
                        <InputGroup className="mb-3">
                            <InputGroup.Text id="set-graded-card-desc">Graded Card Desc</InputGroup.Text>
                            <Form.Control
                                placeholder="Graded Card Description"
                                aria-label="Graded Card Description"
                                aria-describedby="set-graded-card-desc"
                                name='setGradedCardDesc'
                                value={inputValues.setGradedCardDesc}
                                onChange={e => { handleInputChange('setGradedCardDesc', e.target.value) }}
                            />
                        </InputGroup>
                        {/* // TODO: Design Flag selection component */}
                        <InputGroup className="mb-3">
                            <InputGroup.Text id="set-flags">Flags</InputGroup.Text>
                            <Form.Control
                                placeholder="Flags"
                                aria-label="Flags"
                                aria-describedby="set-flags"
                            // name=''
                            // value={inputValues.}
                            // onChange={e => { handleInputChange(e) }}
                            />
                        </InputGroup>
                    </Col>
                    <Col>
                        <InputGroup className="mb-3">
                                <InputGroup.Text id="set-graded-card-desc">Manufacturer</InputGroup.Text>
                                    <SearchableDropdown
                                        value={inputValues.setManuf}
                                        handleValueChange={val => { handleInputChange('setManuf', val) }}
                                        possibleValues={
                                        staticSetInfo.manufacturer ? staticSetInfo.manufacturer.map(ssi => {
                                                return {name:ssi[0], id:ssi[1]}
                                            }) : [""]
                                        }
                                    />
                        </InputGroup>
                        <InputGroup className="mb-3">
                                <InputGroup.Text id="set-graded-card-desc">Brand</InputGroup.Text>
                                    <SearchableDropdown
                                        value={inputValues.setBrand}
                                        handleValueChange={val => handleInputChange('setBrand', val)}
                                        possibleValues={
                                            staticSetInfo.brands ? staticSetInfo.brands.map(ssi => {
                                                return {name:ssi[0], id:ssi[1]}
                                            }) : [""]
                                        }
                                    />
                        </InputGroup>
                        <InputGroup className="mb-3">
                            <InputGroup.Text id="set-mc-blurb">MC Blurb</InputGroup.Text>
                            <Form.Control
                                placeholder="MC Blurb"
                                aria-label="MC Blurb"
                                aria-describedby="set-mc-blurb"
                                value={inputValues.setMCBlurb}
                                onChange={e => { handleInputChange('setMCBlurb', e.target.value) }}
                            />
                        </InputGroup>
                        
                        <DatePicker
                            selected={inputValues?.setReleaseDate}
                            onChange={date => handleInputChange('setReleaseDate', date)}
                        />
                    </Col>
                    <Col>
                        <InputGroup>
                            <InputGroup.Text>Set Blurb</InputGroup.Text>
                            <Form.Control
                                as="textarea"
                                aria-label="Set Blurb"
                                name='setBlurb'
                                value={inputValues.setBlurb}
                                onChange={e => { handleInputChange('setBlurb', e.target.value) }}
                            />
                        </InputGroup>
                    </Col>
                </Row>
            </Container> 
        </> 
    );
}

export default SetInfo;
