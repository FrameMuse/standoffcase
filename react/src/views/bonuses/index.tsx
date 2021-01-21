/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { Article } from "../../app/components/formatting/article"
import { ViewProps } from "../../resources/interfaces/router"
import Bonuses from "./bonuses"

export default (props: ViewProps) => {
  return (
    <main>
      <Article title="Бонусы">
        Отдаёте <em>3 или более</em> предметов - получаете рандомный <br />
        предмет исходя из стоимости вашего контракта
      </Article>
      <Bonuses />
    </main>
  )
}
