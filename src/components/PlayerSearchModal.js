import React, { useState, useCallback, useContext } from 'react';
import { InputGroup, Form } from 'react-bootstrap';
import Button from 'react-bootstrap/Button';
import AsyncSelect from 'react-select/async';
import Modal from 'react-bootstrap/Modal';
import { debounce } from '../utils/string';
import * as API from '../services/API';
import { TokenContext } from '../AppRouter';

const debounceLimit = 800; // 800ms

export default function PlayerSearchModal({ show, setShow, onOk, value }) {
  const handleClose = () => setShow(false);
  const token = useContext(TokenContext);
  const [selectedValue, setSelectedValue] = useState();

  const loadOptions = (inputValue, callback) => {
    API.getPlayersBasedOnPlayerName(token, inputValue ?? value)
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
        alert('getPlayersBasedOnPlayerName error');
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
        <Modal.Header closeButton>Select Player</Modal.Header>
        <Modal.Body>
          <InputGroup className="mb-3 d-flex align-items-center justify-content-center">
            <InputGroup.Text id="player-input">Search player</InputGroup.Text>
            <AsyncSelect
              cacheOptions
              loadOptions={loadOptions}
              defaultOptions
              className="flex-1"
              onChange={handleSelectChange}
            />
          </InputGroup>

          <p>
            <b>Selected player: </b> {selectedValue ? selectedValue : <i>None</i>}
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
