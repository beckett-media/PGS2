import React, { useEffect } from 'react';
import Papa from 'papaparse';
import { useDropzone } from 'react-dropzone';
import Card from 'react-bootstrap/Card';

import columnValidation from '../utils/columnValidation';

export default function ImportCsv({
  setData,
  setColumnValidationStatus,
  registerReset,
  getReadyForNewFile = false,
  setLastFilePath,
}) {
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
    <div>
      <Card className="my-4 text-center">
        <Card.Body>
          <div {...getRootProps({ className: 'dropzone' })}>
            <input {...getInputProps()} />
            {acceptedFiles.length > 0 && !getReadyForNewFile ? (
              <>
                <Card.Title>Importing file:</Card.Title>
                <Card.Subtitle className="mb-2 text-muted">{filePath}</Card.Subtitle>
              </>
            ) : (
              <Card.Text>
                Drag 'n' drop some files here, or click to select files
                <br />
                <em>(Only *.csv files will be accepted)</em>
              </Card.Text>
            )}
          </div>
        </Card.Body>
      </Card>
    </div>
  );
}
