import React, { useEffect } from 'react';
import Papa from 'papaparse';
import { useDropzone } from 'react-dropzone';
import Card from 'react-bootstrap/Card';
import { AiOutlineUpload } from 'react-icons/ai';
import styles from '../pages/ImportChecklist.module.scss';

import columnValidation from '../utils/columnValidation';

export default function ImportCsv({ setData, setColumnValidationStatus, registerReset, setLastFilePath }) {
  const handleFileChange = (file) => {
    Papa.parse(file, {
      complete: function (results) {
        let columnsValidated = columnValidation(results.data[0]);
        if (columnsValidated.status) {
          setData(results.data.filter((row) => row.filter((d) => !!d).length > 0));
          setColumnValidationStatus(columnsValidated);
          setLastFilePath(file.name);
        } else {
          setData('');
          setColumnValidationStatus(columnsValidated);
        }
      },
    });
  };

  const { acceptedFiles, getRootProps, getInputProps, inputRef } = useDropzone({
    accept: {
      'text/csv': [],
    },
    maxFiles: 1,
    onDropAccepted: (files, event) => {
      handleFileChange(files[0]);
    },
  });

  const filePath = acceptedFiles.map((f) => f.path).join(', ');

  useEffect(() => {
    if (acceptedFiles.length > 0) {
      const reset = () => () => {
        acceptedFiles.length = 0;
        acceptedFiles.splice(0, acceptedFiles.length);
        inputRef.current.value = '';
      };
      registerReset(reset);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [acceptedFiles]);

  return (
    <div className={styles.importBody}>
      <Card className="my-4 text-center" id={styles.dropzone}>
        <Card.Body>
          <div {...getRootProps({ className: 'dropzone' })}>
            <input {...getInputProps()} />
            {acceptedFiles.length > 0 ? (
              <>
                <Card.Title id={styles.importing}>Importing file:</Card.Title>
                <Card.Subtitle className="mb-2 text-muted">{filePath}</Card.Subtitle>
              </>
            ) : (
              <Card.Text as="span">
                <h4>Import Checklist</h4>
                Drag 'n' drop some files here, or click to select files
                <br />
                <em>(Only *.csv files will be accepted)</em>
                <p></p>
                <AiOutlineUpload size={40} className="upload-icon" />
              </Card.Text>
            )}
          </div>
        </Card.Body>
      </Card>
    </div>
  );
}
