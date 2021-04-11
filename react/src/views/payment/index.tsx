/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

// STAFF
import FrequentQuestions from "views/support/FrequentQuestions"
import { Article } from "../../app/components/formatting/article"
import useTranslation from "../../resources/hooks/useTranslation"
import Payment from "./Payment"

export default () => {
  useTranslation()
  return (
    <>
      <Article title="Пополнение баланса">
        Отдаёте <em>3 или более</em> предметов - получаете рандомный <br />
        предмет исходя из стоимости вашего контракта
      </Article>
      <Payment />
      <FrequentQuestions defaultQuestion="topUp" />
    </>
  )
}
