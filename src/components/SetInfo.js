import React, { useRef, useState, useEffect } from 'react';
import { Row, Col, InputGroup, Form } from 'react-bootstrap';
import { Button } from 'react-bootstrap';
import DatePicker from 'react-datepicker';
import SearchableDropdown from './SearchableDropdown';
import * as API from '../services/API';
import { useContext } from 'react';
import { TokenContext } from '../AppRouter';
import StaticGroupsModal from './StaticGroupsModal';
import CreateAttributesModal from '../components/CreateAttributesModal';
import CreatePlayerTeamsModal from '../components/CreatePlayerTeamsModal';
import PricingGrid from './PricingGrid';
import { columnHeaders, itemIdIndex } from '../pages/Pricing.data';
import produce from 'immer';

const headerlineColumnOrder = [
  'defaultDescription',
  'flags',
  'currentHighPrice',
  'currentLowPrice',
  'publishedHighPrice',
  'publishedLowPrice',
];

const hiddenHeaderlineColumns = columnHeaders.filter((columnHeader) => {
  return !headerlineColumnOrder.includes(columnHeader);
});

const SetInfo = React.forwardRef(({ inputValues, handleInputChange, headerlineCards }, ref) => {
  const oauthToken = useContext(TokenContext);
  const [staticSetInfo, setStaticSetInfo] = useState('');
  const [hideSetInfo, setHideSetInfo] = useState(false);
  const [show, setShow] = useState(false);
  const [showAttributesModal, setShowAttributesModal] = useState(false);
  const [showPlayerTeamsModal, setShowPlayerTeamsModal] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const gridRef = useRef();
  const [unSavedChanges, setUnsavedChanges] = useState({});
  const [savingChanges, setSavingChanges] = useState(false);
  const [data, setData] = useState(headerlineCards);

  const hasUnsavedChanges = Object.keys(unSavedChanges).length > 0;

  const handleSaveChangesClick = () => {
    setSavingChanges(true);

    API.editHeaderlineChanges(oauthToken, unSavedChanges)
      .then((res) => {
        setData(
          produce((draft) => {
            for (const [itemId, changes] of Object.entries(unSavedChanges)) {
              const rowIndex = draft.findIndex((r) => r[itemIdIndex] === itemId);

              for (const [key, value] of Object.entries(changes)) {
                const colIndex = columnHeaders.indexOf(key);
                if (colIndex >= 0) {
                  draft[rowIndex][colIndex] = key === 'percentage' ? value.changedValue : value;
                  console.log(draft);
                }
              }
            }
          })
        );
        setUnsavedChanges({});
      })
      .finally(() => setSavingChanges(false));
  };

  const headerlineGrid = (
    <PricingGrid
      data={data}
      columnHeaders={columnHeaders}
      hiddenHeaders={hiddenHeaderlineColumns}
      columnHeaderOrders={headerlineColumnOrder}
      ref={gridRef}
      height="20vh"
      unSavedChanges={unSavedChanges}
      setUnsavedChanges={setUnsavedChanges}
    />
  );

  useEffect(() => {
    const getStaticSetInfo = async () => {
      const staticSetInfoPromise = await API.getStaticGroups(oauthToken);
      setStaticSetInfo(staticSetInfoPromise);
    };
    getStaticSetInfo();
  }, [oauthToken]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitting(true);
    API.editSetInfo(oauthToken, inputValues).then((res) => {
      setSubmitting(false);
    });
  };
  return (
    <div ref={ref}>
      {!hideSetInfo ? (
        <Form onSubmit={handleSubmit}>
          <Col className="mt-3">
            <Row>
              <Col>
                <InputGroup className="mb-3">
                  <InputGroup.Text id="set-name">Set Name</InputGroup.Text>
                  <Form.Control
                    placeholder="Set Name"
                    aria-label="Set Name"
                    aria-describedby="set-name"
                    name="setName"
                    value={inputValues.setName}
                    readOnly
                  />
                </InputGroup>
              </Col>
              <Col>
                <InputGroup className="mb-3">
                  <InputGroup.Text id="set-type">Set Type</InputGroup.Text>
                  <Form.Control
                    placeholder="Set Type"
                    aria-label="Set Type"
                    aria-describedby="set-type"
                    name="setType"
                    value={inputValues.setType}
                    onChange={(e) => {
                      handleInputChange('setType', e.target.value);
                    }}
                  />
                </InputGroup>
              </Col>
              <Col>
                <Button
                  variant="outline-secondary align-self-end"
                  onClick={(e) => setShowAttributesModal(true)}
                  className="mb-2"
                >
                  Add New Attribute Data +
                </Button>
                <Button
                  variant="outline-secondary align-self-end"
                  onClick={(e) => setShowPlayerTeamsModal(true)}
                  className="mb-2"
                >
                  Add New Player or Team Data +
                </Button>
              </Col>
              {/* <Col>
                <Row className="justify-content-end px-0 mx-0">
                    <Button className="h-75" variant="outline-secondary" onClick={() => setHideSetInfo(true)} size="sm">
                    Hide Set Info
                    </Button>
                </Row>
                </Col> */}
            </Row>
            <Row>
              <Col>
                <InputGroup className="mb-3">
                  <InputGroup.Text id="set-brand">Brand</InputGroup.Text>
                  <SearchableDropdown
                    value={{ name: inputValues.setBrand, id: 0 }}
                    handleValueChange={(val) => handleInputChange('setBrand', val.name)}
                    possibleValues={
                      staticSetInfo.brands
                        ? staticSetInfo.brands.map((ssi) => {
                            return { name: ssi[0], id: ssi[1] };
                          })
                        : ['']
                    }
                  />
                </InputGroup>
              </Col>
              <Col>
                <InputGroup className="mb-3">
                  <InputGroup.Text id="set-manufacturer">Manufacturer</InputGroup.Text>
                  <SearchableDropdown
                    value={{ name: inputValues.setManuf, id: 0 }}
                    handleValueChange={(val) => {
                      handleInputChange('setManuf', val.name);
                    }}
                    possibleValues={
                      staticSetInfo.manufacturer
                        ? staticSetInfo.manufacturer.map((ssi) => {
                            return { name: ssi[0], id: ssi[1] };
                          })
                        : ['']
                    }
                  />
                </InputGroup>
              </Col>
              <Col>
                <InputGroup>
                  <InputGroup.Text md={6}>Release Date</InputGroup.Text>
                  <DatePicker
                    md={6}
                    style={{ display: 'inline', width: '3em!' }}
                    selected={inputValues?.setReleaseDate}
                    onChange={(date) => handleInputChange('setReleaseDate', date)}
                  />
                </InputGroup>
              </Col>
            </Row>
            <Row>
              <Col>
                <InputGroup className="mb-3">
                  <InputGroup.Text id="set-default-desc">Default Desc</InputGroup.Text>
                  <Form.Control
                    placeholder="Default Description"
                    aria-label="Default Description"
                    aria-describedby="set-default-desc"
                    name="setDefaultDesc"
                    value={inputValues.setDefaultDesc}
                    onChange={(e) => {
                      handleInputChange('setDefaultDesc', e.target.value);
                    }}
                  />
                </InputGroup>
              </Col>
            </Row>
            <Row>
              <Col>
                <InputGroup className="mb-3">
                  <InputGroup.Text id="set-mag-desc">Mag Desc</InputGroup.Text>
                  <Form.Control
                    placeholder="Mag Description"
                    aria-label="Mag Description"
                    aria-describedby="set-mag-desc"
                    name="setMagDesc"
                    value={inputValues.setMagDesc}
                    onChange={(e) => {
                      handleInputChange('setMagDesc', e.target.value);
                    }}
                  />
                </InputGroup>
              </Col>
              <Col>
                <InputGroup className="mb-3">
                  <InputGroup.Text id="set-graded-card-desc">Graded Card Desc</InputGroup.Text>
                  <Form.Control
                    placeholder="Graded Card Description"
                    aria-label="Graded Card Description"
                    aria-describedby="set-graded-card-desc"
                    name="setGradedCardDesc"
                    value={inputValues.setGradedCardDesc}
                    onChange={(e) => {
                      handleInputChange('setGradedCardDesc', e.target.value);
                    }}
                  />
                </InputGroup>
              </Col>
              <Col>
                <InputGroup className="mb-3" onClick={(e) => setShow(true)}>
                  <InputGroup.Text id="set-flags">Flags</InputGroup.Text>
                  <Form.Control
                    placeholder="Flags"
                    aria-label="Flags"
                    aria-describedby="set-flags"
                    value={inputValues.setFlags}
                    readOnly
                  />
                </InputGroup>
              </Col>
            </Row>
            <Row>
              <Col>
                <InputGroup className="mb-3">
                  <InputGroup.Text id="set-web-desc">Web Desc</InputGroup.Text>
                  <Form.Control
                    placeholder="Web Description"
                    aria-label="Web Description"
                    aria-describedby="set-web-desc"
                    name="setWebDesc"
                    value={inputValues.setWebDesc}
                    onChange={(e) => {
                      handleInputChange('setWebDesc', e.target.value);
                    }}
                  />
                </InputGroup>
              </Col>
              <Col>
                <InputGroup className="mb-3">
                  <InputGroup.Text id="set-book-desc">Book Desc</InputGroup.Text>
                  <Form.Control
                    placeholder="Book Description"
                    aria-label="Book Description"
                    aria-describedby="set-book-desc"
                    name="setBookDesc"
                    value={inputValues.setBookDesc}
                    onChange={(e) => {
                      handleInputChange('setBookDesc', e.target.value);
                    }}
                  />
                </InputGroup>
              </Col>
              <Col></Col>
            </Row>
            <Row>
              <Col>
                <InputGroup className="mb-3">
                  <InputGroup.Text id="set-mc-blurb">MC Blurb</InputGroup.Text>
                  <Form.Control
                    placeholder="MC Blurb"
                    aria-label="MC Blurb"
                    aria-describedby="set-mc-blurb"
                    value={inputValues.setMCBlurb}
                    onChange={(e) => {
                      handleInputChange('setMCBlurb', e.target.value);
                    }}
                  />
                </InputGroup>
              </Col>
            </Row>
            <Row>
              <Col>
                <InputGroup className="mb-3">
                  <InputGroup.Text>Set Blurb</InputGroup.Text>
                  <Form.Control
                    as="textarea"
                    aria-label="Set Blurb"
                    name="setBlurb"
                    value={inputValues.setBlurb}
                    onChange={(e) => {
                      handleInputChange('setBlurb', e.target.value);
                    }}
                  />
                </InputGroup>
              </Col>
              <Col>
                <Row className="mx-0 px-0 pb-3 h-100 w-100 align-items-end">
                  <Col className="align-items-end">
                    <Row>
                      <Button variant="outline-info align-self-end" type="submit" disabled={submitting}>
                        Submit Set Information Edits
                      </Button>
                    </Row>
                  </Col>
                </Row>
              </Col>
            </Row>
            {/* Heading Here */}
            <Row className="mx-0 px-0 py-4">
              <Col>
                <h4 className="text-center mt-2 mb-0">Headerlines</h4>
              </Col>
            </Row>
            {hasUnsavedChanges || savingChanges ? (
              <Button
                variant="info"
                onClick={handleSaveChangesClick}
                disabled={savingChanges}
                className="float-right text-white"
              >
                Save Changes
              </Button>
            ) : null}
            <Row>{headerlineGrid}</Row>
          </Col>
        </Form>
      ) : (
        <Row className="mx-0 px-0 py-4">
          <Button className="h-100" variant="outline-secondary" onClick={(e) => setHideSetInfo(false)} size="sm">
            Show Set Info
          </Button>
        </Row>
      )}
      <StaticGroupsModal
        handleInputChange={handleInputChange}
        searchableData={staticSetInfo.flags}
        show={show}
        value={inputValues.setFlags}
        inputName={'setFlags'}
        setShow={setShow}
      ></StaticGroupsModal>
      <CreateAttributesModal
        show={showAttributesModal}
        setShow={setShowAttributesModal}
        autoSelectedValue={false}
        setStaticSetInfo={setStaticSetInfo}
      ></CreateAttributesModal>
      <CreatePlayerTeamsModal
        show={showPlayerTeamsModal}
        setShow={setShowPlayerTeamsModal}
        autoSelectedValue={false}
        setStaticSetInfo={setStaticSetInfo}
      ></CreatePlayerTeamsModal>
    </div>
  );
});

export default SetInfo;
