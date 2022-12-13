import { useState, useContext } from 'react';
import { Form, Modal, Button, Row, Col, InputGroup, ToggleButtonGroup, ToggleButton } from 'react-bootstrap';
import { staticGroups } from '../pages/Pricing.data';
import SearchableDropdown from './SearchableDropdown';
import * as API from '../services/API';
import { TokenContext } from '../AppRouter';

function CreatePlayerTeamsModal({ show, setShow, autoSelectedValue, setStaticSetInfo }) {
  const [selectedValue, setSelectedValue] = useState('player');
  const [newValue, setNewValue] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const oauthToken = useContext(TokenContext);
  const handleClose = () => setShow(false);

  const handleSelectedChange = (value) => {
    setSelectedValue(value);
    setNewValue('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitting(true);
    selectedValue === 'player'
      ? API.addPlayer(oauthToken, newValue)
          .then((res) => {
            setSubmitting(false);
            handleClose();
          })
          .catch((error) => {
            console.error('ERROR', error);
            alert('Submission Failed ' + error);
            setSubmitting(false);
          })
      : API.addTeam(oauthToken, newValue)
          .then((res) => {
            setSubmitting(false);
            handleClose();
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
        <Modal.Title>Add a New Player or Team</Modal.Title>
      </Modal.Header>
      <Form onSubmit={handleSubmit}>
        <Modal.Body>
          <Row>
            <InputGroup className="mb-3">
              <ToggleButtonGroup
                type="radio"
                name="options"
                value={selectedValue}
                onChange={(value) => handleSelectedChange(value)}
              >
                <ToggleButton id="player" variant="outline-primary" value="player" key="player">
                  Player
                </ToggleButton>
                <ToggleButton id="team" variant="outline-primary" value="team" key="team">
                  Team
                </ToggleButton>
              </ToggleButtonGroup>
            </InputGroup>
            {/* 
                We need a simple Input Text Field here to input
                the name of the player or team.
            */}
            <InputGroup className="mb-3">
              <InputGroup.Text id="text input">
                New {selectedValue[0].toUpperCase() + selectedValue.slice(1)} Name:
              </InputGroup.Text>
              <Form.Control
                placeholder={`New ${selectedValue[0].toUpperCase() + selectedValue.slice(1)} Name`}
                aria-label={'New Player or Team'}
                aria-describedby="new-player-or-team"
                name="newPlayerOrTeam"
                value={newValue}
                onChange={(e) => setNewValue(e.target.value)}
              />
            </InputGroup>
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

export default CreatePlayerTeamsModal;
