import React, { useState } from 'react';
import { useContext } from 'react';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Card from 'react-bootstrap/Card';
import { TokenContext } from '../AppRouter';
//import * as API from '../functions/items';
import PlayerTable from '../components/PlayerTable';
import TeamTable from '../components/TeamTable';
import * as API from '../services/API';

export default function TestPlayerTeams() {
  const oauthToken = useContext(TokenContext);
  const [playerData, setPlayerData] = useState();
  const [teamData, setTeamData] = useState();

  function handleSearch(event) {
    event.preventDefault();
    const player = event.target.player.value;
    const team = event.target.team.value;

    const isPlayer = typeof player === 'string' && player.trim().length > 0;
    const isTeam = typeof team === 'string' && team.trim().length > 0;
    if (isPlayer && isTeam) {
      API.getTeamsBasedOnTeamName(oauthToken, team).then((data) => {
        console.log(data);
        setTeamData([data['executionResult']['success']['returnValue']]);
      });
      API.getPlayersBasedOnPlayerName(oauthToken, player).then((data) => {
        console.log(data);
        setPlayerData([data['executionResult']['success']['returnValue']]);
      });
    } else if (isPlayer) {
      API.getTeamsBasedOnPlayerName(oauthToken, player).then((data) => {
        console.log(data);
        setTeamData([data['executionResult']['success']['returnValue']]);
      });
      API.getPlayersBasedOnPlayerName(oauthToken, player).then((data) => {
        console.log(data);
        setPlayerData([data['executionResult']['success']['returnValue']]);
      });
    } else if (isTeam) {
      API.getTeamsBasedOnTeamName(oauthToken, team).then((data) => {
        console.log(data);
        setTeamData([data['executionResult']['success']['returnValue']]);
      });
      API.getPlayersBasedOnTeamName(oauthToken, team).then((data) => {
        console.log(data);
        setPlayerData([data['executionResult']['success']['returnValue']]);
      });
    }
  }

  return (
    <div className="w-75 mx-auto">
      <Card className="my-4">
        <Card.Body>
          <Form className="mb-4" onSubmit={handleSearch}>
            <Row>
              <Col xs={12} sm={6}>
                <Form.Group className="mb-2" controlId="player">
                  <Form.Label>Player</Form.Label>
                  <Form.Control type="text" required />
                </Form.Group>
              </Col>
              <Col xs={12} sm={6}>
                <Form.Group className="mb-2" controlId="team">
                  <Form.Label>Team</Form.Label>
                  <Form.Control type="text" required />
                </Form.Group>
              </Col>
            </Row>
            <Button variant="primary" type="submit" className="mt-2">
              Search
            </Button>
          </Form>
        </Card.Body>
      </Card>
      <div>
        <PlayerTable data={playerData} />
      </div>
      <div>
        <TeamTable data={teamData} />
      </div>
    </div>
  );
}
