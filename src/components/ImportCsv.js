import React from 'react';
import { useState, useEffect } from 'react';
import Papa from 'papaparse';
import { useDropzone } from 'react-dropzone';
import Card from 'react-bootstrap/Card';

import columnValidation from '../utils/columnValidation';

function Accept({ onDrop, getReadyForNewFile = false }) {
  const { acceptedFiles, getRootProps, getInputProps } = useDropzone({
    accept: {
      'text/csv': [],
    },
    maxFiles: 1,
    onDropAccepted: (files, event) => {
      if (onDrop) {
        onDrop(files[0]);
      }
    },
  });

  const filePath = acceptedFiles.map((f) => f.path).join(', ');

  return (
    <Card className="mt-4 text-center">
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
  );
}

export default function ImportCsv({ setData, setColumnValidationStatus, setLastFilePath, getReadyForNewFile = false }) {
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

  return (
    <div>
      <Accept onDrop={handleFileChange} getReadyForNewFile={getReadyForNewFile} />
    </div>
  );
}
