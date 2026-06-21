import {Component} from 'react'
import Loader from 'react-loader-spinner'
import {Link} from 'react-router-dom'
import LatestMatch from '../LatestMatch'
import MatchCard from '../MatchCard'
import MatchStatistics from '../MatchStatistics'
import './index.css'

const teamBackgroundColors = {
  RCB: 'rcb',
  KKR: 'kkr',
  KXP: 'kxp',
  CSK: 'csk',
  RR: 'rr',
  MI: 'mi',
  SH: 'sh',
  DC: 'dc',
}

class TeamMatches extends Component {
  state = {
    teamData: {},
    isLoading: true,
  }

  componentDidMount() {
    this.getTeamMatches()
  }

  getTeamMatches = async () => {
    const {match} = this.props
    const {id} = match.params

    const response = await fetch(`https://apis.ccbp.in/ipl/${id}`)
    const data = await response.json()

    const updatedData = {
      teamBannerUrl: data.team_banner_url,
      latestMatchDetails: {
        umpires: data.latest_match_details.umpires,
        result: data.latest_match_details.result,
        manOfTheMatch: data.latest_match_details.man_of_the_match,
        id: data.latest_match_details.id,
        date: data.latest_match_details.date,
        venue: data.latest_match_details.venue,
        competingTeam: data.latest_match_details.competing_team,
        competingTeamLogo: data.latest_match_details.competing_team_logo,
        firstInnings: data.latest_match_details.first_innings,
        secondInnings: data.latest_match_details.second_innings,
        matchStatus: data.latest_match_details.match_status,
      },
      recentMatches: data.recent_matches.map(each => ({
        umpires: each.umpires,
        result: each.result,
        manOfTheMatch: each.man_of_the_match,
        id: each.id,
        date: each.date,
        venue: each.venue,
        competingTeam: each.competing_team,
        competingTeamLogo: each.competing_team_logo,
        firstInnings: each.first_innings,
        secondInnings: each.second_innings,
        matchStatus: each.match_status,
      })),
    }

    this.setState({
      teamData: updatedData,
      isLoading: false,
    })
  }

  render() {
    const {teamData, isLoading} = this.state
    const {match} = this.props
    const {id} = match.params
    const bgClass = teamBackgroundColors[id]

    const wonMatches =
      teamData.recentMatches?.filter(
        eachMatch => eachMatch.matchStatus === 'Won',
      ).length || 0

    const lostMatches =
      teamData.recentMatches?.filter(
        eachMatch => eachMatch.matchStatus === 'Lost',
      ).length || 0

    const drawnMatches =
      teamData.recentMatches?.filter(
        eachMatch => eachMatch.matchStatus === 'Drawn',
      ).length || 0

    return (
      <div className={`teamMatchesContainer ${bgClass}`}>
        {isLoading ? (
          <div data-testid="loader">
            <Loader type="Oval" color="#ffffff" height={50} width={50} />
          </div>
        ) : (
          <div className="matchesContainer">
            <Link to="/">
              <button type="button" className="backButton">
                Back
              </button>
            </Link>
            <img
              src={teamData.teamBannerUrl}
              alt="team banner"
              className="teamBanner"
            />

            <LatestMatch latestMatchDetails={teamData.latestMatchDetails} />

            <ul className="recentMatchesList">
              {teamData.recentMatches.map(eachMatch => (
                <MatchCard key={eachMatch.id} matchDetails={eachMatch} />
              ))}
            </ul>
            <MatchStatistics
              won={wonMatches}
              lost={lostMatches}
              drawn={drawnMatches}
            />
          </div>
        )}
      </div>
    )
  }
}

export default TeamMatches
