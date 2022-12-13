import { useContext, useState } from 'react';
import { TokenContext } from '../AppRouter';
import { Form, Row, Col, Button, InputGroup, Alert } from 'react-bootstrap';
import { SPORT_CATEGORIES } from '../utils/constants';
import * as API from '../services/API';
import { Queue } from '../utils/queue';

const PlayerPercentageReport = () => {
  const oauthToken = useContext(TokenContext);

  const [sport, setSport] = useState('');
  const [minYear, setMinYear] = useState();
  const [maxYear, setMaxYear] = useState();
  const [reportData, setReportData] = useState();

  const [ready, setready] = useState(false);
  const [queryActive, setQueryActive] = useState(false);

  const yearError =
    !minYear ||
    !maxYear ||
    minYear > maxYear ||
    minYear < 1950 ||
    maxYear > 2030 ||
    maxYear < 1950 ||
    minYear > 2030 ||
    maxYear - minYear > 60;

  async function getReportData(oauthToken, sport, minYear, maxYear) {
    const setQueue = new Queue();
    const playerQueue = new Queue();
    let setPagination = 0;
    let setCount = 0;

    const yearArray = [minYear.toString()];
    const altYearArray = [maxYear.toString()];
    for (let i = parseInt(minYear); i < parseInt(maxYear); i++) {
      let secondHalfofNextYear = (i + 1).toString().slice(2);
      let years = `${i.toString()}-${secondHalfofNextYear}`;
      yearArray.push(years, (i + 1).toString());
      altYearArray.push(i.toString());
    }

    let firstResult = true;
    let initialSets = await API.pprGetTotalSets(oauthToken, sport, altYearArray, 0);
    setQueue.enqueueBatch(initialSets.map((set) => set[0]));
    setPagination = parseInt(initialSets[initialSets.length - 1][1]);
    setCount = initialSets.length;

    while (setQueue.length > 0 || playerQueue.length > 0) {
      while (setQueue.length > 0) {
        let playersPromise = [];
        for (var i = 0; i < 5; i++) {
          let currSets = setQueue.batchDequeue(30);
          if (currSets.length === 0) break;
          playersPromise.push(API.pprGetPlayersPerSets(oauthToken, currSets));
        }
        let currPlayers = (await Promise.all(playersPromise)).flat();
        playerQueue.enqueueBatch(currPlayers);
      }
      while (playerQueue.length > 0) {
        let pprPromise = [];
        for (var k = 0; k < 10; k++) {
          let returnPlayers = playerQueue.batchDequeue(20).map((player) => parseInt(player));
          if (returnPlayers.length === 0) break;
          pprPromise.push(API.pprGetPricePlayerPercentageMatrix(oauthToken, returnPlayers, yearArray));
        }
        let awaitedPromise = (await Promise.all(pprPromise)).flat(1);
        let output = Array.from(new Set(awaitedPromise.map((x) => JSON.stringify(x))), (x) => JSON.parse(x));
        if (firstResult) {
          setReportData(output);
          firstResult = false;
          setready(true);
        } else {
          setReportData((prev) => [...prev, ...output]);
        }
      }
      if (setCount % 100 === 0) {
        let promisedSets = await API.pprGetTotalSets(oauthToken, sport, altYearArray, setPagination);
        setQueue.enqueueBatch(promisedSets.map((set) => set[0]));
        setPagination = parseInt(promisedSets[promisedSets.length - 1][1]);
        setCount += promisedSets.length;
      }
    }

    if (firstResult) {
      setReportData([]);
      setready(true);
    }
  }

  const handleTryAgain = () => {
    setQueryActive(false);
    setSport('');
    setMinYear('');
    setMaxYear('');
    setready(false);
    setReportData();
  };

  function sortData(reportData) {
    let sortedData = Array.from(new Set(reportData.map((x) => JSON.stringify(x))), (x) => JSON.parse(x));
    sortedData.sort((a, b) => {
      if (a[2] === b[2]) {
        if (a[3] === b[3]) {
          return a[0].localeCompare(b[0]);
        }
        return a[3].localeCompare(b[3]);
      }
      return a[2].localeCompare(b[2]);
    });
    return sortedData;
  }

  function downloadReport(reportData) {
    let csvContent = 'data:text/csv;charset=utf-8,';
    csvContent += 'Year, Player Name, Last Name, First Name, Percentage\r';
    sortData(reportData).forEach((rowArray) => {
      let row = `${rowArray[0]},"${rowArray[1]}","${rowArray[2]}","${rowArray[3]}",${rowArray[4]}`;
      csvContent += `${row}\r`;
    });
    var encodedUri = encodeURI(csvContent);
    var link = document.createElement('a');
    let sportCategory = '';
    SPORT_CATEGORIES.forEach((category) => {
      if (category.id.toString() === sport) {
        sportCategory = category.name;
      }
    });
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `${minYear}-${maxYear} ${sportCategory} Players Percentage Report.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  return (
    <div>
      <Col className="d-flex flex-grow-1 style={{ flexDirection: 'column' }} pt-4">
        <Row className="m-0 p-0">
          {!ready ? (
            <div>
              <div className="w-100 p-0 border rounded p-4 bg-light d-flex">
                <Row>
                  <h5>Player Percentage Report Parameters</h5>
                  <InputGroup className="mb-3">
                    <Form.Control
                      as="select"
                      value={sport}
                      onChange={(e) => {
                        setSport(e.target.value);
                      }}
                      disabled={queryActive}
                    >
                      <option value="">Select a Sport</option>
                      {SPORT_CATEGORIES.map((sport) => (
                        <option value={sport.id} key={sport.id}>
                          {sport.name}
                        </option>
                      ))}
                    </Form.Control>
                    <Form.Control
                      type="number"
                      placeholder="Min Year"
                      value={minYear}
                      onChange={(e) => setMinYear(e.target.value)}
                      disabled={queryActive}
                    />
                    <Form.Control
                      type="number"
                      placeholder="Max Year"
                      value={maxYear}
                      onChange={(e) => setMaxYear(e.target.value)}
                      disabled={queryActive}
                    />
                    <Button
                      variant="primary"
                      onClick={() => {
                        setQueryActive(true);
                        getReportData(oauthToken, sport, minYear, maxYear);
                      }}
                      disabled={queryActive || sport === '' || yearError}
                    >
                      Submit
                    </Button>
                  </InputGroup>
                  {!sport && <div className="text-danger">Sport is Required.</div>}
                  {!minYear && <div className="text-danger">Minimum Year is Required.</div>}
                  {!maxYear && <div className="text-danger">Maximum Year is Required.</div>}
                  {minYear > maxYear && (
                    <div className="text-danger">Minimum Year must be smaller than or equal to Maximum Year.</div>
                  )}
                  {(minYear < 1950 || maxYear > 2030) && (
                    <div className="text-danger">Years must be between 1950 and 2030.</div>
                  )}
                  {maxYear - minYear > 60 && (
                    <div className="text-danger">Year range must be less than or equal to 60 years.</div>
                  )}
                </Row>
              </div>
            </div>
          ) : (
            <Row className="mx-0 mt-3 flex-grow-1">
              <>
                <Col sm={10} className="w-100 p-0 rounded p-4 bg-light">
                  {reportData.length > 0 ? (
                    <div>
                      <div>
                        The report can be downloaded as a CSV file.
                        <br />
                        The report currently has{' '}
                        {
                          Array.from(new Set(reportData.map((x) => JSON.stringify(x))), (x) => JSON.parse(x)).length
                        }{' '}
                        entries.
                        <br />
                        The report may not be finished generating, but you can download it now.
                      </div>
                      <br />
                      <Button variant="primary" onClick={() => downloadReport(reportData)} disabled={!ready}>
                        Download Report
                      </Button>
                    </div>
                  ) : (
                    <div>
                      <div>
                        There are no entries in the report.
                        <br />
                        Please try again with different parameters.
                      </div>
                      <br />
                      <Button
                        variant="primary"
                        onClick={() => {
                          handleTryAgain();
                        }}
                      >
                        New Search
                      </Button>
                    </div>
                  )}
                </Col>
              </>
            </Row>
          )}
        </Row>
      </Col>
    </div>
  );
};

export default PlayerPercentageReport;
