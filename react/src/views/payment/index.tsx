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
  const payment = useTranslation(trans => trans.views.payment)
  return (
    <>
      <Article title={payment.title}>
        {payment.desc}
      </Article>
      <Payment />
      <FrequentQuestions defaultQuestion="topUp" />
    </>
  )
}
