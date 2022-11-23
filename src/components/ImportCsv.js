import React from "react";
import Papa from "papaparse";
import { useDropzone } from "react-dropzone";
import Card from 'react-bootstrap/Card';

import columnValidation from "../utils/columnValidation";

function Accept({ onDrop }) {
  const {
    acceptedFiles,
    getRootProps,
    getInputProps
  } = useDropzone({
    accept: {
      'text/csv': []
    },
    maxFiles: 1,
    onDropAccepted: (files, event) => {
      if (onDrop) {
        onDrop(files[0]);
      }
    }
  });

  const filePath = acceptedFiles.map(f => f.path).join(', ');

  return (
    <Card className="my-4 text-center">
      <Card.Body>
        <div {...getRootProps({ className: 'dropzone' })}>
          <input {...getInputProps()} />
          {
            acceptedFiles.length > 0 ? (
              <>
                <Card.Title>Files imported:</Card.Title>
                <Card.Subtitle className="mb-2 text-muted">
                  {filePath}
                </Card.Subtitle>
              </>
            ) : (
              <Card.Text>
                Drag 'n' drop some files here, or click to select files
                <br />
                <em>(Only *.csv files will be accepted)</em>
              </Card.Text>
            )
          }
        </div>
      </Card.Body>
    </Card>
  );
}

export default function ImportCsv({ setData, setColumnValidationStatus }) {
  const handleFileChange = (file) => {
    Papa.parse(file, {
      complete: function (results) {
        let columnsValidated = columnValidation(results.data[0]);
        if (columnsValidated.status) {
          setData(results.data);
          setColumnValidationStatus(columnsValidated);
        } else {
          setData("");
          setColumnValidationStatus(columnsValidated);
        }
      },
    });
  };

  return (
    <div>
      <Accept onDrop={handleFileChange} />
    </div>
  );
}
