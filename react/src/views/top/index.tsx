/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

// SCSS
import "../../assets/scss/views/top.scss"
// STAFF
import { ViewProps } from "../../resources/interfaces/router"
import { Article } from "../../app/components/formatting/article"
import SwitchContent, { SwitchContentRoute } from "../../app/components/other/SwitchContent"
import { TotalTop } from "./TotalTop"
import { DailyTop } from "./DailyTop"
import FrequentQuestions from "views/support/FrequentQuestions"

export default (props: ViewProps) => {
  return (
    <>
      <Article title="Топ пользователей">
        Отдаёте <em>3 или более</em> предметов - получаете рандомный
        <br />
        предмет исходя из стоимости вашего контракта
      </Article>
      <div className="top">
        <SwitchContent type="custom-content" style="separate" menu="Общий топ, Топ дня">
          <SwitchContentRoute path="Общий топ">
            <TotalTop />
          </SwitchContentRoute>
          <SwitchContentRoute path="Топ дня">
            <DailyTop />
          </SwitchContentRoute>
        </SwitchContent>
      </div>
      <FrequentQuestions defaultQuestion="top" />
    </>
  )
}
