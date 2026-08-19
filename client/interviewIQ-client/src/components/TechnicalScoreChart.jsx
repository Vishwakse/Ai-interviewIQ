import React, { useContext } from 'react'
import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis, 
} from 'recharts'
import moment from 'moment'
import { UserProvider } from './ContextProvider'

function TechnicalScoreChart() {

  const {allInterviews} = useContext(UserProvider)

  if (!allInterviews?.length) {
    return (
      <div className="h-[320px] flex items-center justify-center text-slate-400">
        No interview data available
      </div>
    )
  }

  const data = allInterviews.map((interview) => ({
    technicalScore: interview.technicalScore,
    date: moment(interview.startedAt).format("DD MMM")
  }))

  return (
    <div className="w-full h-[320px]">

      <ResponsiveContainer width="100%" height="100%">

        <LineChart
          data={data}
          margin={{
            top: 10,
            right: 20,
            left: 0,
            bottom: 10,
          }}
        >

          <CartesianGrid
            strokeDasharray="4 4"
            stroke="rgba(255,255,255,0.08)"
          />

          <XAxis
            dataKey="date"
            tick={{ fill: "#94a3b8", fontSize: 12 }}
            tickLine={false}
            axisLine={false}
          />

          <YAxis
            domain={[0, 10]}
            tick={{ fill: "#94a3b8", fontSize: 12 }}
            tickLine={false}
            axisLine={false}
          />

          <Tooltip
            contentStyle={{
              borderRadius: "12px",
              border: "1px solid rgba(255,255,255,0.1)",
              background: "#12181B",
              boxShadow: "0 10px 25px rgba(0,0,0,.4)",
              color: "#f1f5f9"
            }}
            labelStyle={{ color: "#f1f5f9" }}
          />

          <Legend
            wrapperStyle={{
              paddingTop: 10,
              color: "#cbd5e1"
            }}
          />

          <Line
            type="monotone"
            dataKey="technicalScore"
            name="Technical Score"
            stroke="#2dd4bf"
            strokeWidth={3}
            dot={{
              r: 5,
              fill: "#2dd4bf",
              stroke: "#0F1417",
              strokeWidth: 2
            }}
            activeDot={{
              r: 8,
              fill: "#2dd4bf"
            }}
          />

        </LineChart>

      </ResponsiveContainer>

    </div>
  )
}

export default TechnicalScoreChart