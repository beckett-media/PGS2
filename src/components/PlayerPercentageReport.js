import { useContext, useState } from 'react';
import { TokenContext } from '../AppRouter';
import { Form, Row, Col, Button, InputGroup } from 'react-bootstrap';
import { SPORT_CATEGORIES } from '../utils/constants';
import * as API from '../services/API';
import { Queue } from '../utils/queue';

const PlayerPercentageReport = () => {
  const oauthToken = useContext(TokenContext);

  const [sport, setSport] = useState();
  const [sportCategory, setSportCategory] = useState();
  const [minYear, setMinYear] = useState();
  const [maxYear, setMaxYear] = useState();
  const [reportData, setReportData] = useState();
  const [totalSize, setTotalSize] = useState(0);

  const [ready, setready] = useState(false);
  const [queryActive, setQueryActive] = useState(false);

  async function getReportData(oauthToken, sport, minYear, maxYear) {
    const setQueue = new Queue();
    const itemQueue = new Queue();
    const playerQueue = new Queue();
    const countQueue = new Queue();
    let setPagination = 0;
    let setCount = 0;

    const yearArray = [];
    for (let i = minYear; i <= maxYear; i++) {
      yearArray.push(i.toString());
    }

    setTotalSize(await API.pprGetTotalSetSize(oauthToken, sport, yearArray));

    let firstResult = true;
    let initialSets = await API.pprGetTotalSets(oauthToken, sport, yearArray, 0);
    setQueue.enqueueBatch(initialSets.map((set) => set[0]));
    setPagination = parseInt(initialSets[initialSets.length - 1][1]);
    setCount = initialSets.length;

    while (setQueue.length > 0 || itemQueue.length > 0 || playerQueue.length > 0) {
      while (setQueue.length > 0) {
        let itemsPromise = [];
        for (var i = 0; i < 5; i++) {
          let currSets = setQueue.batchDequeue(20);
          if (currSets.length === 0) break;
          itemsPromise.push(API.pprGetItemsPerSets(oauthToken, currSets));
        }
        let currItems = (await Promise.all(itemsPromise)).flat();
        itemQueue.enqueueBatch(currItems);
      }
      while (itemQueue.length > 0) {
        let playerCountPromise = [];
        for (var j = 0; j < 5; j++) {
          let currItems = itemQueue.batchDequeue(500);
          if (currItems.length === 0) break;
          playerCountPromise.push(API.pprGetPlayersPerItem(oauthToken, currItems));
        }
        let playersMappedToSets = Array.from(new Set((await Promise.all(playerCountPromise)).flat()));
        let currPlayers = playersMappedToSets.map((item) => item[0]);
        let currCounts = playersMappedToSets.map((item) => item[1]);
        playerQueue.enqueueBatch(currPlayers);
        countQueue.enqueueBatch(currCounts);
      }
      while (playerQueue.length > 0) {
        let playerNamePromise = [];
        for (var k = 0; k < 10; k++) {
          let currPlayers = playerQueue.batchDequeue(500).map((player) => parseInt(player));
          let currCounts = countQueue.batchDequeue(500);
          if (currPlayers.length === 0) break;
          playerNamePromise.push(API.pprGetPlayerNamesMapped(oauthToken, currPlayers, currCounts));
        }
        let currPlayers = Array.from(new Set((await Promise.all(playerNamePromise)).flat()));
        if (firstResult) {
          setReportData(currPlayers);
          firstResult = false;
          setready(true);
        } else {
          setReportData((prev) => [...prev, ...currPlayers]);
        }
      }
      if (setCount % 20 === 0) {
        let promisedSets = await API.pprGetTotalSets(oauthToken, sport, yearArray, setPagination);
        setQueue.enqueueBatch(promisedSets.map((set) => set[0]));
        setPagination = parseInt(promisedSets[promisedSets.length - 1][1]);
        setCount += promisedSets.length;
      }
    }
  }

  function consolidateData(reportData) {
    let playerMap = new Map();
    reportData.forEach((row) => {
      let playerId = row[0];
      let playerName = row[1];
      let setID = row[2];
      if (playerMap.has(playerId)) {
        let playerData = playerMap.get(playerId);
        playerData[2].add(setID);
      } else {
        playerMap.set(playerId, [playerId, playerName, new Set([setID])]);
      }
    });
    let consolidatedData = [];
    playerMap.forEach((value) => {
      let playerId = value[0];
      let playerName = value[1];
      let firstName = playerName.split(',')[1];
      let lastName = playerName.split(',')[0];
      let setCount = value[2].size;
      consolidatedData.push([playerId, playerName, firstName, lastName, setCount]);
    });
    return consolidatedData.sort((a, b) => {
      if (a[3] < b[3]) return -1;
      if (a[3] > b[3]) return 1;
      if (a[2] < b[2]) return -1;
      if (a[2] > b[2]) return 1;
      return 0;
    });
  }

  function downloadReport(reportData) {
    let csvContent = 'data:text/csv;charset=utf-8,';
    csvContent += 'Player Name, Last Name, First Name, Percentage\r';
    consolidateData(reportData).forEach((rowArray) => {
      let playerName = rowArray[1];
      let firstName = rowArray[2];
      let lastName = rowArray[3];
      let playerPercentage = Math.round((rowArray[4] / totalSize) * 10000) / 100;
      let row = `"${playerName}",${lastName},${firstName},${playerPercentage}`;
      csvContent += `${row}\r`;
    });
    var encodedUri = encodeURI(csvContent);
    var link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `player_percentage_report_${minYear}_${maxYear}.csv`);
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
              <div className="w-100 p-0 border rounded p-4 bg-light d-flex align-items-center">
                <h5>Player Percentage Report Parameters</h5>
                <InputGroup className="mb-3">
                  <Form.Control
                    as="select"
                    value={sport}
                    onChange={(e) => {
                      setSport(e.target.value);
                      setSportCategory(SPORT_CATEGORIES.find((sport) => sport.id === parseInt(e.target.value)));
                    }}
                    disabled={queryActive}
                  >
                    <option value="">Select a Sport</option>
                    {SPORT_CATEGORIES.map((sport) => (
                      <option value={sport.id}>{sport.name}</option>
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
                    disabled={queryActive}
                  >
                    Submit
                  </Button>
                </InputGroup>
              </div>
            </div>
          ) : (
            <Row className="mx-0 mt-3 flex-grow-1">
              <>
                <Col sm={10} className="w-100 p-0 rounded p-4 bg-light">
                  <div>
                    The report can be downloaded as a CSV file.
                    <br />
                    The report currently has {reportData.length} entries.
                    <br />
                    The report may not be finished generating, but you can download it now.
                  </div>
                  <br />
                  <Button variant="primary" onClick={() => downloadReport(reportData)} disabled={!ready}>
                    Download Report
                  </Button>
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
