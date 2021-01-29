/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

// SCSS
import { useSelector } from "react-redux"
import "../../assets/scss/components/statistics.scss"

export type stat = "battles" | "cases" | "contracts" | "online" | "users"

export default function Statistics() {
  const stats = useSelector(state => state.statistics)

  return (
    <div className="statistics">
      <StatisticsEntry name="Открыто кейсов" value={stats?.cases} />
      <StatisticsEntry name="Контрактов" value={stats?.contracts} />
      <StatisticsEntry name="Пользователей" value={stats?.users} />
      <StatisticsEntry name="Сражения" value={stats?.battles} />
      <StatisticsEntry name="Онлайн" value={stats?.online} />
    </div>
  )
}

function StatisticsEntry({ value = 12, name = "analing" }) {
  return (
    <div className="statistics__entry">
      <span className="statistics__value">{value.toLocaleString()}</span>
      <span className="statistics__key">{name}</span>
    </div>
  )
}
