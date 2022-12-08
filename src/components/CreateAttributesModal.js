import { useState, useContext } from 'react';
import { Form, Modal, Button, Row, Col, InputGroup } from 'react-bootstrap';
import { staticGroups } from '../pages/Pricing.data';
import SearchableDropdown from './SearchableDropdown';
import * as API from '../services/API';
import { TokenContext } from '../AppRouter';
function CreateAttributesModal({ show, setShow, autoSelectedValue, setStaticSetInfo }) {
  const oauthToken = useContext(TokenContext);
  const handleClose = () => setShow(false);
  const [selectedValue, setSelectedValue] = useState(autoSelectedValue);
  const [newValue, setNewValue] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const handleSelectedChange = (value) => {
    setSelectedValue(value);
    setNewValue('');
  };
  const handleNewValueChange = (value) => {
    setNewValue(value);
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitting(true);
    API.addStaticGroups(oauthToken, selectedValue.name, newValue)
      .then((res) => {
        setSubmitting(false);
        handleClose();
        API.getStaticGroups(oauthToken)
          .then((res) => {
            setStaticSetInfo(res);
          })
          .catch((error) => {
            console.error('ERROR', error);
            alert('Call for static groups failed ' + error);
          });
      })
      .catch((error) => {
        console.error('ERROR', error);
        alert('Submission Failed ' + error);
        setSubmitting(false);
      });
  };
  return (
    <Modal show={show} onHide={handleClose}>
      <Modal.Header closeButton>
        <Modal.Title>Create New Static Group</Modal.Title>
      </Modal.Header>
      <Form onSubmit={handleSubmit}>
        <Modal.Body>
          <Row>
            <InputGroup className="mb-3">
              <InputGroup.Text id="static-group">Static Group:</InputGroup.Text>
              <Col md="4" lg="2" className="mb-sm-2 mb-xs-2 mb-lg-0 w-50">
                <SearchableDropdown
                  value={selectedValue}
                  handleValueChange={(val) => handleSelectedChange(val)}
                  possibleValues={
                    staticGroups
                      ? staticGroups.map((sg) => {
                          return { name: sg.name, id: sg.groupTypeId };
                        })
                      : ['']
                  }
                />
              </Col>
            </InputGroup>
            {selectedValue ? (
              <Col>
                <InputGroup className="mb-3">
                  <InputGroup.Text id="new-static-group">
                    New {selectedValue.name[0].toUpperCase() + selectedValue.name.slice(1)}:
                  </InputGroup.Text>
                  <Form.Control
                    placeholder={`New ${selectedValue.name[0].toUpperCase() + selectedValue.name.slice(1)}`}
                    aria-label="New Static Group"
                    aria-describedby="new-static-group"
                    name="newStaticGroup"
                    value={newValue}
                    onChange={(e) => {
                      handleNewValueChange(e.target.value);
                    }}
                  />
                </InputGroup>
              </Col>
            ) : null}
          </Row>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button disabled={submitting} variant="primary" type="submit">
            Submit Changes
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
}

export default CreateAttributesModal;
