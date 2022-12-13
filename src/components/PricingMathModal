import React from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import Table from 'react-bootstrap/Table';
import { mathSupportHeaders } from '../pages/Pricing.data';
import { pricingFormatter, toTitleCase } from '../utils/string';

export default function PricingMathModal({ show, setShow, data = [] }) {
  const handleClose = () => setShow(false);

  const handleOkClick = () => {
    handleClose();
  };

  return (
    <>
      <Modal show={show} onHide={handleClose} centered dialogClassName="fit-content">
        <Modal.Header closeButton>Math on the selected rows</Modal.Header>
        <Modal.Body>
          <Table striped bordered hover>
            <thead>
              <tr>
                <th>Card Number / Math</th>
                {mathSupportHeaders.map((h) => (
                  <th key={h}>{toTitleCase(h)}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {data.map((r, idx) => (
                <tr key={idx}>
                  <td>{r.cardNum}</td>
                  {mathSupportHeaders.map((h) => (
                    <td key={h}>{pricingFormatter(r[h])}</td>
                  ))}
                </tr>
              ))}
              <tr>
                <td>Sum</td>
                {mathSupportHeaders.map((h) => {
                  let sum = 0;
                  for (const r of data) {
                    sum += Number(r[h]);
                  }
                  return <td key={h}>{pricingFormatter(sum)}</td>;
                })}
              </tr>
              <tr>
                <td>Average</td>
                {mathSupportHeaders.map((h) => {
                  let sum = 0;
                  for (const r of data) {
                    sum += Number(r[h]);
                  }
                  const avg = (sum / data.length).toFixed(2);
                  return <td key={h}>{pricingFormatter(avg)}</td>;
                })}
              </tr>
            </tbody>
          </Table>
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
