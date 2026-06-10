import './index.css'

const LatestMatch = props => {
  const {latestMatchDetails} = props
  const {
    competingTeam,
    competingTeamLogo,
    date,
    venue,
    result,
    firstInnings,
    secondInnings,
    manOfTheMatch,
    umpires,
  } = latestMatchDetails

  return (
    <div className="latestMatchContainer">
      <h1 className="latestMatchHeading">Latest Matches</h1>

      <div className="latestMatchCard">
        <div className="latestMatchLeft">
          <p className="teamName">{competingTeam}</p>
          <p className="matchDate">{date}</p>
          <p className="matchVenue">{venue}</p>
          <p className="matchResult">{result}</p>
        </div>

        <div className="latestMatchCenter">
          <img
            src={competingTeamLogo}
            alt={`latest match ${competingTeam}`}
            className="competingTeamLogo"
          />
        </div>

        <div className="latestMatchRight">
          <p className="inningsLabel">First Innings</p>
          <p className="inningsValue">{firstInnings}</p>

          <p className="inningsLabel">Second Innings</p>
          <p className="inningsValue">{secondInnings}</p>

          <p className="inningsLabel">Man Of The Match</p>
          <p className="inningsValue">{manOfTheMatch}</p>

          <p className="inningsLabel">Umpires</p>
          <p className="inningsValue">{umpires}</p>
        </div>
      </div>
    </div>
  )
}

export default LatestMatch
