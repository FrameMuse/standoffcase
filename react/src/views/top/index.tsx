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
import useTranslation from "resources/hooks/useTranslation"

export default (props: ViewProps) => {
  const top = useTranslation(trans => trans.views.top)
  return (
    <>
      <Article title={top.article?.title}>
        {top.article?.desc?.[0]} <em>{top.article?.desc?.em}</em> - {top.article?.desc?.[1]}
      </Article>
      <div className="top">
        <SwitchContent type="custom-content" style="separate" menu={[top.tops?.common || "", top.tops?.daily || ""]}>
          <SwitchContentRoute path={top.tops?.common || ""}>
            <TotalTop />
          </SwitchContentRoute>
          <SwitchContentRoute path={top.tops?.daily || ""}>
            <DailyTop />
          </SwitchContentRoute>
        </SwitchContent>
      </div>
      <FrequentQuestions defaultQuestion="top" />
    </>
  )
}
