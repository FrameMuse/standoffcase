/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import AuthRequired from "app/components/UI/AuthRequired"
import FrequentQuestions from "views/support/FrequentQuestions"
import { Article } from "../../app/components/formatting/article"
import Bonuses from "./bonuses"

export default () => {
  return (
    <>
      <Article title="Бонусы">
        Отдаёте <em>3 или более</em> предметов - получаете рандомный <br />
        предмет исходя из стоимости вашего контракта
      </Article>
      <AuthRequired>
        <Bonuses />
      </AuthRequired>
      <FrequentQuestions defaultQuestion="bonuses" />
    </>
  )
}
