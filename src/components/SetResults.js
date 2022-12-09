import { useState } from 'react';
import { Button, ListGroup } from 'react-bootstrap';
import * as API from '../services/API';
import { useContext } from 'react';
import { TokenContext } from '../AppRouter';
import { IoIosArrowForward } from 'react-icons/io';
import Loading from './Loading';

export default function SetResults({
  data,
  setTableData,
  toggleSetSelected,
  setInputValues,
  setTableDataRecieved,
  pendingSetSearch,
  setPendingSetRetrieval,
  pendingSetRetrieval,
  inputValues,
}) {
  const oauthtoken = useContext(TokenContext);

  const [setSelected, setSetSelected] = useState();

  async function searchSet(setId) {
    setPendingSetRetrieval(true);
    let items = null;
    let setInfo = null;
    let date = null;
    let itemsPromise = API.getItemsFromSetSearch(oauthtoken, setId);
    let setsPromise = API.getSetInfo(oauthtoken, setId);
    await Promise.all([itemsPromise, setsPromise])
      .then((values) => {
        items = values[0];
        date = new Date(values[1].setReleaseDate);
        values[1].setReleaseDate = Date.parse(date);
        setInfo = values[1];
      })
      .catch((err) => {
        alert('Call failed! ' + err);
      });
    if (items != null && setInfo != null) {
      setTableData(items.executionResult.success.returnValue);
      setInputValues(setInfo);
      setTableDataRecieved(true);
      toggleSetSelected(true);
    }
    setPendingSetRetrieval(false);
  }

  function groupedData() {
    return Object.values(data).sort((a, b) => {
      if (a[0] < b[0] || (a[0] === b[0] && a[1] < b[1])) {
        return -1;
      } else return 1;
    });
  }

  return (
    <>
      <div className="bg-light rounded border">
        <ListGroup style={{ overflowY: 'scroll', maxHeight: '60vh' }}>
          {groupedData().map((item) => {
            return (
              <a
                href="#"
                id={item[2]}
                onClick={() => setSetSelected(item[2])}
                key={item[2]}
                className={
                  'list-group-item list-group-item-action' +
                  (item[2] === inputValues.setId
                    ? ' bg-info text-white'
                    : item[2] === setSelected
                    ? ' bg-secondary text-white'
                    : 'bg-light')
                }
              >
                {`${item[0]} ${item[1]}`}
              </a>
            );
          })}
        </ListGroup>

        <Button variant="info" className="text-white w-100" onClick={() => searchSet(setSelected)}>
          {pendingSetRetrieval ? (
            <Loading size="sm" />
          ) : (
            <>
              Select <IoIosArrowForward />
            </>
          )}
        </Button>
      </div>
    </>
  );
}
