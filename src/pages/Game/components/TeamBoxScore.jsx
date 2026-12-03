import PlayerBoxScore from "../../../components/BoxScore/PlayerBoxScore";
import TeamScore from "../../../components/BoxScore/TeamScore";



const TeamBoxScore = ({game, team}) => {
  console.log(team)

  return(
    <div className="team-score-container">
      {/* MAIN TITLE  */}
      {/* <span className="team-main-title">Miami Heat</span>

      <TeamScore /> */}

      <span className="player-box-title">Starters</span>

      <PlayerBoxScore homeTeam={team} type={"starters"}/>

      <span className="player-box-title">Bench</span>

      <PlayerBoxScore homeTeam={team} type={"bench"}/>
    </div>
  )
}

export default TeamBoxScore;