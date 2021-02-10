/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

// STAFF
import { Article } from "../../app/components/formatting/article"
import { Payment } from "./Payment"

export default () => {
  return (
    <>
      <Article title="Пополнение баланса">
        Отдаёте <em>3 или более</em> предметов - получаете рандомный <br />
        предмет исходя из стоимости вашего контракта
      </Article>
      <Payment />
    </>
  )
}
