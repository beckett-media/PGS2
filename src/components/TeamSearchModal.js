import React, { useState, useMemo, useCallback, useContext } from 'react';
import { InputGroup, Form } from 'react-bootstrap';
import Button from 'react-bootstrap/Button';
import AsyncSelect from 'react-select/async';
import Modal from 'react-bootstrap/Modal';
import { debounce } from '../utils/string';
import * as API from '../services/API';
import { TokenContext } from '../AppRouter';

const debounceLimit = 800; // 800ms

export default function TeamSearchModal({ show, setShow, onOk, value }) {
  const handleClose = () => setShow(false);
  const token = useContext(TokenContext);
  const [selectedValue, setSelectedValue] = useState();

  const loadOptions = (inputValue, callback) => {
    API.getTeamsBasedOnTeamName(token, inputValue ?? value)
      .then((res) => {
        const {
          executionResult: { success, type },
        } = res;
        if (type !== 'success') {
          callback([]);
          return;
        }

        callback(success.returnValue.map((v) => ({ value: v, label: v })));
      })
      .catch((e) => {
        alert('getTeamsBasedOnTeamName error');
        console.error(e);
      });
  };

  const handleSelectChange = useCallback((e) => {
    setSelectedValue(e.value);
  }, []);

  const handleOkClick = () => {
    onOk(selectedValue);
    handleClose();
  };

  React.useEffect(() => {
    setSelectedValue(value);
  }, [value]);

  return (
    <>
      <Modal show={show} onHide={handleClose} centered dialogClassName="fit-content">
        <Modal.Header closeButton>Select Team</Modal.Header>
        <Modal.Body>
          <InputGroup className="mb-3 d-flex align-items-center justify-content-center">
            <InputGroup.Text id="team-input">Search team</InputGroup.Text>
            <AsyncSelect
              cacheOptions
              loadOptions={loadOptions}
              defaultOptions
              className="flex-1"
              onChange={handleSelectChange}
            />
          </InputGroup>

          <p>
            <b>Selected team: </b> {selectedValue ? selectedValue : <i>None</i>}
          </p>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="primary" onClick={handleOkClick}>
            Ok
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}
