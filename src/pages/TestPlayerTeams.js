import React, { useState } from "react";
import { useContext } from 'react';
import { TokenContext } from '../AppRouter';
import * as items from "../functions/items";
import PlayerTable from "../components/PlayerTable";
import TeamTable from "../components/TeamTable";

export default function TestPlayerTeams() {
  const authToken = useContext(TokenContext);

  const [player, setPlayer] = useState("");
  const [team, setTeam] = useState("");
  const [playerData, setPlayerData] = useState();
  const [teamData, setTeamData] = useState();

  function handleSearch(event) {
    event.preventDefault();
    const isPlayer = typeof player === "string" && player.trim().length > 0;
    const isTeam = typeof team === "string" && team.trim().length > 0;
    if (isPlayer && isTeam) {
      items.getTeamsBasedOnTeamName(null, team).then((data) => {
        setTeamData([data["executionResult"]["success"]["returnValue"]]);
      });
      items.getPlayersBasedOnPlayerName(null, player).then((data) => {
        setPlayerData([data["executionResult"]["success"]["returnValue"]]);
      });
    } else if (isPlayer) {
      items.getTeamsBasedOnPlayerName(null, player).then((data) => {
        setTeamData([data["executionResult"]["success"]["returnValue"]]);
      });
      items.getPlayersBasedOnPlayerName(null, player).then((data) => {
        setPlayerData([data["executionResult"]["success"]["returnValue"]]);
      });
    } else if (isTeam) {
      items.getTeamsBasedOnTeamName(null, team).then((data) => {
        setTeamData([data["executionResult"]["success"]["returnValue"]]);
      });
      items.getPlayersBasedOnTeamName(null, team).then((data) => {
        setPlayerData([data["executionResult"]["success"]["returnValue"]]);
      });
    }
  }

  return (
    <div>
      <form onSubmit={handleSearch}>
        <div>
          <label>Player</label>
          <input
            type="text"
            id="player"
            value={player}
            onChange={(event) => setPlayer(event.target.value)}
          />
        </div>
        <div>
          <label>Team</label>
          <input
            type="text"
            id="team"
            value={team}
            onChange={(event) => setTeam(event.target.value)}
          />
        </div>
        <button type="submit">Search</button>
      </form>
      <div>
        <PlayerTable data={playerData} />
      </div>
      <div>
        <TeamTable data={teamData} />
      </div>
    </div>
  );
}
