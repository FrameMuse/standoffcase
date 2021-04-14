/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import AuthRequired from "app/components/UI/AuthRequired"
import useTranslation from "resources/hooks/useTranslation"
import FrequentQuestions from "views/support/FrequentQuestions"
import { Article } from "../../app/components/formatting/article"
import Bonuses from "./bonuses"

export default () => {
  const bonuses = useTranslation(trans => trans.views.bonuses)
  return (
    <>
      <Article title={bonuses.article?.title}>
        {bonuses.article?.desc?.[0]} <em>{bonuses.article?.desc?.em}</em> - {bonuses.article?.desc?.[1]}
      </Article>
      <AuthRequired>
        <Bonuses />
      </AuthRequired>
      <FrequentQuestions defaultQuestion="bonuses" />
    </>
  )
}
