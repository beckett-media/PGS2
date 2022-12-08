import React, { useState, useCallback, useContext, useMemo } from 'react';
import { InputGroup, Form } from 'react-bootstrap';
import Button from 'react-bootstrap/Button';
import AsyncSelect from 'react-select/async';
import Modal from 'react-bootstrap/Modal';
import debounce from 'lodash.debounce';
import * as API from '../services/API';
import { TokenContext } from '../AppRouter';

const debounceLimit = 500; // 500ms

export default function PlayerSearchModal({ show, setShow, onOk, value }) {
  const handleClose = () => setShow(false);
  const token = useContext(TokenContext);
  const [selectedPlayers, setSelectedPlayers] = useState([]);

  const loadOptions = useCallback(
    (inputValue, callback) => {
      API.getPlayersBasedOnPlayerName(token, inputValue)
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
    },
    [token]
  );

  const debouncedLoad = useMemo(() => debounce(loadOptions, debounceLimit), [loadOptions]);

  const handleSelectChange = useCallback((e) => {
    setSelectedPlayers((values) => [...new Set([...values, e.value])]);
  }, []);

  const handleOkClick = () => {
    onOk(selectedPlayers.join('; '));
    handleClose();
  };

  const removePlayer = (p) => {
    setSelectedPlayers((values) => values.filter((v) => v !== p));
  };

  React.useEffect(() => {
    setSelectedPlayers((value || '').split('; '));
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
              loadOptions={debouncedLoad}
              className="flex-1"
              placeholder="Input player ..."
              onChange={handleSelectChange}
            />
          </InputGroup>

          <p className="mb-2">
            <b>Selected players</b>
          </p>
          <ul>
            {selectedPlayers.map((p) => (
              <li className="my-1" key={p}>
                {p}{' '}
                <Button variant="outline-danger" size="sm" className="ml-md-4" onClick={() => removePlayer(p)}>
                  Remove
                </Button>
              </li>
            ))}
          </ul>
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
