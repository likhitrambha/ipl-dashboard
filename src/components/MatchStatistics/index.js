import {PieChart, Pie, Cell, Legend, ResponsiveContainer} from 'recharts'

import './index.css'

const MatchStatistics = props => {
  const {won, lost, drawn} = props

  const data = [
    {
      name: 'Won',
      value: won,
    },
    {
      name: 'Lost',
      value: lost,
    },
    {
      name: 'Drawn',
      value: drawn,
    },
  ]

  const COLORS = ['#4caf50', '#f44336', '#ffc107']

  return (
    <div className="chartContainer">
      <h1 className="chartHeading">Match Statistics</h1>

      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie data={data} dataKey="value" outerRadius={100} label>
            {data.map((entry, index) => (
              <Cell key={entry.name} fill={COLORS[index]} />
            ))}
          </Pie>

          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  )
}

export default MatchStatistics
