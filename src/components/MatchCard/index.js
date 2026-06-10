import './index.css'

const MatchCard = props => {
  const {matchDetails} = props
  const {competingTeam, competingTeamLogo, result, matchStatus} = matchDetails

  const statusClass = matchStatus === 'Won' ? 'matchWon' : 'matchLost'

  return (
    <li className="matchCard">
      <img
        src={competingTeamLogo}
        alt={`competing team ${competingTeam}`}
        className="matchLogo"
      />
      <div className="matchTeamDetails">
        <p className="matchTeamName">{competingTeam}</p>
        <p className="matchResult">{result}</p>
        <p className={`matchStatus ${statusClass}`}>{matchStatus}</p>
      </div>
    </li>
  )
}

export default MatchCard
