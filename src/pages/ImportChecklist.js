import React, { useState, useContext, useEffect } from 'react';
import Button from 'react-bootstrap/Button';
import Spinner from 'react-bootstrap/Spinner';
import Alert from 'react-bootstrap/Alert';
import ImportCsv from '../components/ImportCsv';
import ImportTable from '../components/ImportTable';
import { TokenContext } from '../AppRouter';
import { importDriver } from '../utils/importFunctions';
import styles from './ImportChecklist.module.scss';

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

export default function ImportChecklist() {
  const authToken = useContext(TokenContext);

  const [data, setData] = useState();
  const [loading, setLoading] = useState(false);
  const [showAlert, setShowAlert] = useState(true);
  const [columnValidationStatus, setColumnValidationStatus] = useState();

  function submitChecklist() {
    setLoading(true);
    sleep(2000).finally(() => setLoading(false));
    importDriver(data);
  }

  useEffect(() => {
    setShowAlert(true);
  }, [columnValidationStatus]);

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

      {columnValidationStatus?.status ? (
        <div className="w-full">
          <Button variant="primary" onClick={submitChecklist} className={styles.checklistSubmitBtn} disabled={loading}>
            {loading ? (
              <>
                <Spinner as="span" animation="border" size="sm" role="status" aria-hidden="true" />
                <span className="visually-hidden">Loading...</span>
              </>
            ) : (
              'Submit'
            )}
          </Button>
        </div>
      ) : null}

      <div className={styles.checklistTableContainer}>
        <ImportTable data={data} columnValidationStatus={columnValidationStatus} />
      </div>
    </div>
  );
}
