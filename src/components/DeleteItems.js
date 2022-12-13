import produce, { current } from 'immer';
import { useState } from 'react';
import { Button } from 'react-bootstrap';
import { columnHeaders } from '../pages/Pricing.data';
import * as API from '../services/API';

export default function DeleteItems({
  oauthToken = '',
  nodes = [],
  setUnsavedChanges = null,
  setTableData = null,
  gridRef = null,
  deletingRows = false,
  setDeletingRows = null,
}) {
  const handleDeleteClick = () => {
    setDeletingRows(true);
    const selectedIDs = nodes.map((d) => d.itemId);
    const deletePromise = API.deleteItems(oauthToken, selectedIDs);
    setUnsavedChanges(
      produce((draft) => {
        selectedIDs.forEach((id) => {
          delete draft[id];
        });
      })
    );
    deletePromise.then(() => {
      setTableData((currentData) => {
        return currentData.filter((data) => !selectedIDs.includes(data[columnHeaders.indexOf('itemId')]));
      });
      setDeletingRows(false);
    });
  };

  return (
    <Button
      variant="danger"
      onDoubleClick={handleDeleteClick}
      classname="inline text-white mx-1"
      disabled={deletingRows}
    >
      Delete Items
    </Button>
  );
}
