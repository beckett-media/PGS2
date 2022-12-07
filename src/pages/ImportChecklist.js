import React, { useState, useContext, useEffect, useCallback } from 'react';
import Button from 'react-bootstrap/Button';
import Spinner from 'react-bootstrap/Spinner';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Alert from 'react-bootstrap/Alert';
import ImportCsv from '../components/ImportCsv';
import ImportTable from '../components/ImportTable';
import { TokenContext } from '../AppRouter';
import { importDriver } from '../utils/importFunctions';
import styles from './ImportChecklist.module.scss';
import ProgressBar from 'react-bootstrap/ProgressBar';
import { AiOutlineFileAdd } from 'react-icons/ai';
import { ImportError } from '../utils/error';

export default function ImportChecklist() {
  const authToken = useContext(TokenContext);

  const [data, setData] = useState();
  const [loading, setLoading] = useState(false);
  const [showAlert, setShowAlert] = useState(true);
  const [showMessage, setShowMessage] = useState(); // 'success' , 'danger', undefined
  const [columnValidationStatus, setColumnValidationStatus] = useState(false);
  const [message, setMessage] = useState();
  const [progress, setProgress] = useState(0.0);
  const [resetDropzone, setResetDropzone] = useState();
  const [lastFilePath, setLastFilePath] = useState('');

  function submitChecklist() {
    setLoading(true);
    initMessage();
    importDriver(authToken, data, setProgress)
      .then(() => {
        setMessage('Items Successfully Uploaded: '.concat(lastFilePath));
        setShowMessage('success');

        if (resetDropzone) {
          resetDropzone();
        }
      })
      .catch((e) => {
        if (e instanceof ImportError) {
          setMessage(e.message);
          setShowMessage('danger');
          setProgress(0.0);
        } else {
          setMessage(e.message);
          setShowMessage('danger');
          setProgress(0.0);
        }
      })
      .finally(() => {
        setLoading(false);
        setShowAlert(false);
        setProgress(0.0);
      });
  }

  const initMessage = useCallback(() => {
    setMessage();
    setShowMessage(false);
  }, []);

  useEffect(() => {
    setShowAlert(true);
    initMessage();
  }, [columnValidationStatus, initMessage]);

  const shouldShowMessage = showMessage === 'success' || showMessage === 'danger';
  const shouldShowTable = showMessage === 'danger' || (!showMessage && !message);

  return (
    <Col className="d-flex w-100" style={{ flexDirection: 'column' }}>
      <Row className="w-75 mx-auto">
        <ImportCsv
          setData={setData}
          setColumnValidationStatus={setColumnValidationStatus}
          setLastFilePath={setLastFilePath}
          registerReset={setResetDropzone}
        />
      </Row>
      <Row className="w-75 mx-auto px-3 mt-4">
        {!columnValidationStatus || !showAlert ? null : columnValidationStatus.status ? (
          <Alert variant="success" className="mt-0 mb-4" onClose={() => setShowAlert(false)} dismissible>
            CSV Successfully Validated!
          </Alert>
        ) : (
          <Alert variant="danger" className="mt-0 mb-4" onClose={() => setShowAlert(false)} dismissible>
            <Alert.Heading>CSV is in Wrong Format!</Alert.Heading>
            <p>{columnValidationStatus.reason}</p>
          </Alert>
        )}

        {shouldShowMessage ? (
          <Alert variant={showMessage} onClose={() => setShowMessage()} dismissible>
            {message}
          </Alert>
        ) : null}
      </Row>

      {shouldShowTable && columnValidationStatus?.status ? (
        <Row className="w-75 mx-auto px-3 mb-3">
          {!loading ? (
            <Col className="mx-0 px-0">
              <Button
                onClick={submitChecklist}
                variant="info"
                type="submit"
                className="h-100 w-20 text-white"
                id={styles.checklistSubmitBtn}
                disabled={loading}
              >
                Submit
                <AiOutlineFileAdd size={20} className={styles.addIcon} />
              </Button>
            </Col>
          ) : (
            <Row className="mt-0 mb-1 pl-0 pr-n3">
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

      {shouldShowTable ? (
        <Row className={styles.checklistTableContainer + 'd-flex flex-grow-1 m-0 p-0'}>
          <ImportTable data={data} columnValidationStatus={columnValidationStatus} />
        </Row>
      ) : null}
    </Col>
  );
}
