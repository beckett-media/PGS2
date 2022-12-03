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
    await API.getItemsFromSetSearch(oauthtoken, setId)
      .then((value) => {
        items = value;
      })
      .catch((error) => {
        console.error('ERROR', error);
        alert('Call failed! ' + error);
      });
    let setInfo = null;
    await API.getSetInfo(oauthtoken, setId)
      .then((value) => {
        let date = new Date(value.setReleaseDate);
        value['setReleaseDate'] = Date.parse(date);
        setInfo = value;
      })
      .catch((error) => {
        console.error('ERROR', error);
        alert('Call failed! ' + error);
      });
    if (items != null && setInfo != null) {
      setTableData(items.executionResult.success.returnValue);
      setInputValues(setInfo);
      setTableDataRecieved(true);
    }
    setPendingSetRetrieval(false);
  }

  return (
<<<<<<< HEAD
    <Col className="m-3 h-100">
      {!hideSetResults ? (
        <Form onSubmit={handleSearch}>
          <h5>Set Results</h5>
          <Card className="m-2 h-100" style={{ overflow: 'scroll', maxHeight: '70vh' }}>
            {pendingSetSearch ? (
              <Loading />
            ) : (
              <ListGroup variant="flush">
                {data.map((item) => {
                  return (
                    <ListGroup.Item id={item[2]} key={item[2]} onClick={handleClick}>
                      <Col className="d-flex" id={item[2]}>
                        <Row className={'me-1'} id={item[2]}>
                          <Form.Check
                            checked={item[2] === checked}
                            type={'radio'}
                            onChange={(e) => handleRadioChange(e, item[2])}
                          />
                        </Row>
                        <Row id={item[2]} value={item[2]}>
                          {`${item[0]}, ${item[1]}`}
                        </Row>
                      </Col>
                    </ListGroup.Item>
                  );
                })}
              </ListGroup>
            )}
          </Card>
          <Button className="m-1" variant="success" type="submit" disabled={!checked || pendingSetRetrieval}>
            {pendingSetRetrieval ? <Loading size="sm" /> : 'Select'}
          </Button>
          <Button variant="outline-secondary" onClick={toggleHideSetResults}>
            Hide
          </Button>
        </Form>
      ) : (
        <Button className="h-75" variant="outline-secondary" onClick={toggleHideSetResults} size="sm">
          Switch Set
=======
    <>
      <div className="bg-light rounded border">
        <ListGroup style={{ overflowY: 'scroll', maxHeight: '60vh' }}>
          {data.map((item) => {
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
                {`${item[0]}, ${item[1]}`}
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
>>>>>>> 4992a76 (feat: stash conflict)
        </Button>
      </div>
    </>
  );
}
