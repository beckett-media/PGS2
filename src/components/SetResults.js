import { useState } from 'react';
import { Button, Collapse, Fade, Card, ListGroup, Form, Row, Col } from 'react-bootstrap';
import * as API from '../services/API';
import { useContext } from 'react';
import { TokenContext } from '../AppRouter';
import Loading from './Loading';

export default function SetResults({
  data,
  setTableData,
  setInputValues,
  setTableDataRecieved,
  hideSetResults,
  setHideSetResults,
  setSetSelected,
  pendingSetSearch,
  setPendingSetRetrieval,
  pendingSetRetrieval,
}) {
  const oauthtoken = useContext(TokenContext);

  const [checked, setChecked] = useState('');

  // Change Handlers
  const handleRadioChange = (e, id) => {
    setChecked(id);
  };
  const handleClick = (e) => {
    setChecked(e.target.id);
  };
  const toggleHideSetResults = (e) => {
    setHideSetResults(!hideSetResults);
  };
  async function handleSearch(e) {
    e.preventDefault();
    let setId = checked;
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
      setSetSelected(true);
      setInputValues(setInfo);
      setTableDataRecieved(true);
      setHideSetResults(true);
    }
    setPendingSetRetrieval(false);
  }

  return (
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
        </Button>
      )}
    </Col>
  );
}
