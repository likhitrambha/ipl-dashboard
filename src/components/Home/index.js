import {Component} from 'react'
import Loader from 'react-loader-spinner'
import TeamCard from '../TeamCard'
import 'react-loader-spinner/dist/loader/css/react-spinner-loader.css'
import './index.css'

class Home extends Component {
  state = {
    iplTeams: [],
    isLoading: true,
  }

  componentDidMount() {
    this.getIplteams()
  }

  getIplteams = async () => {
    const response = await fetch('https://apis.ccbp.in/ipl')
    const responseData = await response.json()
    const updatedData = responseData.teams.map(data => ({
      id: data.id,
      name: data.name,
      teamImageUrl: data.team_image_url,
    }))

    this.setState({
      iplTeams: updatedData,
      isLoading: false,
    })
  }

  render() {
    const {iplTeams, isLoading} = this.state
    return (
      <div className="homePage">
        {isLoading ? (
          <div data-testid="loader">
            <Loader type="Oval" color="#ffffff" height={50} width={50} />
          </div>
        ) : (
          <div className="teamsContainer">
            <div className="logoContainer">
              <img
                className="logo"
                src="https://assets.ccbp.in/frontend/react-js/ipl-logo-img.png"
                alt="ipl logo"
              />
              <h1 className="homeHeading">IPL Dashboard</h1>
            </div>
            <ul className="teamsList">
              {iplTeams.map(eachTeam => (
                <TeamCard key={eachTeam.id} iplTeamDetails={eachTeam} />
              ))}
            </ul>
          </div>
        )}
      </div>
    )
  }
}
export default Home
