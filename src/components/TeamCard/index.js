import {Link} from 'react-router-dom'
import './index.css'

const TeamCard = props => {
  const {iplTeamDetails} = props
  const {id, name, teamImageUrl} = iplTeamDetails
  return (
    <Link to={`/team-matches/${id}`} className="teamLink">
      <li className="teamCard">
        <img className="teamLogo" src={teamImageUrl} alt={name} />
        <p className="teamName">{name}</p>
      </li>
    </Link>
  )
}
export default TeamCard
