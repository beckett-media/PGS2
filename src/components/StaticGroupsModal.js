import React, { useState } from 'react';
import { InputGroup, Badge } from 'react-bootstrap';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import SearchableDropdown from './SearchableDropdown';
export default function StaticGroupsModal({ handleInputChange, show, setShow, searchableData, inputName, value }) {
  const handleClose = () => setShow(false);
  return (
    <>
      <Modal show={show} onHide={handleClose} centered dialogClassName="fit-content">
        <Modal.Header closeButton>
          {value.split('; ').length
            ? value.split('; ').map((term, index) => (
                <h3 key={'static-' + index}>
                  <Badge
                    onClick={(e) => {
                      e.preventDefault();
                      handleInputChange(inputName, term, false);
                    }}
                    className="m-1"
                    bg={'success'}
                    key={'static-term-' + index}
                  >
                    {term}
                  </Badge>
                </h3>
              ))
            : null}
        </Modal.Header>
        <Modal.Body>
          <InputGroup className="mb-3 d-flex align-items-center justify-content-center">
            <InputGroup.Text id="set-manufacturer">Flags</InputGroup.Text>
            <SearchableDropdown
              handleValueChange={(val) => handleInputChange(inputName, val.name)}
              possibleValues={
                searchableData
                  ? searchableData.map((ssi) => {
                      return { name: ssi[0], id: ssi[1] };
                    })
                  : ['']
              }
            />
          </InputGroup>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}
