/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import AuthRequired from "app/components/other/AuthRequired"
import useRestrictedArea from "resources/hooks/useRestrictedArea"
import useTranslation from "resources/hooks/useTranslation"
import { inter } from "resources/utils"
import FrequentQuestions from "views/support/FrequentQuestions"
import { Article } from "../../app/components/formatting/article"
import Bonuses from "./bonuses"

export default () => {
  const bonuses = useTranslation(trans => trans.views.bonuses)
  return (
    <>
      <Article title={bonuses.article?.title}>
        {inter(bonuses.article?.desc)}
      </Article>
      <AuthRequired>
        <Bonuses />
      </AuthRequired>
      <FrequentQuestions defaultQuestion="bonuses" />
    </>
  )
}
