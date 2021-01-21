/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

// SCSS
import "../../assets/scss/components/statistics.scss"

export default function Statistics() {
  return (
    <div className="statistics">
      <StatisticsEntry name="Открыто кейсов" value={10782100} />
      <StatisticsEntry name="Контрактов" value={110849} />
      <StatisticsEntry name="Пользователей" value={2710740} />
      <StatisticsEntry name="Сражения" value={3450870} />
      <StatisticsEntry name="Онлайн" value={10849} />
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
