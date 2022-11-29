import React, { useState, useContext, useEffect, useCallback } from 'react';
import Button from 'react-bootstrap/Button';
import Spinner from 'react-bootstrap/Spinner';
import Alert from 'react-bootstrap/Alert';
import ImportCsv from '../components/ImportCsv';
import ImportTable from '../components/ImportTable';
import { TokenContext } from '../AppRouter';
import { importDriver } from '../utils/importFunctions';
import styles from './ImportChecklist.module.scss';
import ProgressBar from 'react-bootstrap/ProgressBar';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

export default function ImportChecklist() {
  const authToken = useContext(TokenContext);

  const [data, setData] = useState();
  const [loading, setLoading] = useState(false);
  const [showAlert, setShowAlert] = useState(true);
  const [columnValidationStatus, setColumnValidationStatus] = useState();
  const [successMessage, setSuccessMessage] = useState();
  const [errorMessage, setErrorMessge] = useState();
  const [progress, setProgress] = useState(0.0);

  function submitChecklist() {
    setLoading(true);
    initMessage();
    setShowAlert(false);
    importDriver(authToken, data, setProgress)
      .then(() => {
        setSuccessMessage('Items Successfully Uploaded!');
      })
      .catch((e) => {
        setErrorMessge('Items Not Uploaded Successfully');
      })
      .finally(() => setLoading(false));
  }

  const shouldShowMessage = !!successMessage || !!errorMessage;

  const hideMessage = () => {
    if (successMessage) {
      setSuccessMessage();
    } else if (errorMessage) {
      setErrorMessge();
    }
  };

  const initMessage = useCallback(() => {
    setSuccessMessage();
    setErrorMessge();
  }, []);

  useEffect(() => {
    setShowAlert(true);
    initMessage();
  }, [columnValidationStatus, initMessage]);

  return (
    <div className="w-75 mx-auto">
      <div>
        <ImportCsv setData={setData} setColumnValidationStatus={setColumnValidationStatus} />
      </div>
      {!columnValidationStatus || !showAlert ? null : columnValidationStatus.status ? (
        <Alert variant="success" onClose={() => setShowAlert(false)} dismissible>
          CSV is validated successfully
        </Alert>
      ) : (
        <Alert variant="danger" onClose={() => setShowAlert(false)} dismissible>
          <Alert.Heading>CSV is in wrong format!</Alert.Heading>
          <p>{columnValidationStatus.reason}</p>
        </Alert>
      )}

      {shouldShowMessage ? (
        <Alert variant={successMessage ? 'success' : 'danger'} onClose={hideMessage} dismissible>
          {successMessage || errorMessage}
        </Alert>
      ) : null}

      {columnValidationStatus?.status ? (
        <Row className="w-full mx-0 px-0 my-5">
          {!loading ? (
            <Col className="mx-0 px-0">
              <Button
                variant="primary"
                onClick={submitChecklist}
                className={styles.checklistSubmitBtn}
                disabled={loading}
              >
                Submit
              </Button>
            </Col>
          ) : (
            <Row className="mx-0 px-0">
              <Col md={1} className="px-0 d-flex justify-content-center">
                <Spinner as="span" animation="border" size="sm" role="status" aria-hidden="true" />
              </Col>
              <Col md={11} className="mx-0 px-0">
                <ProgressBar now={progress * 100} className="" />
                <span className="visually-hidden">Loading...</span>
              </Col>
            </Row>
          )}
        </Row>
      ) : null}

      <div className={styles.checklistTableContainer}>
        <ImportTable data={data} columnValidationStatus={columnValidationStatus} />
      </div>
    </div>
  );
}
