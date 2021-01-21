/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { Article } from "../../app/components/formatting/article"
import Features from "../../app/components/formatting/features"
import { ViewProps } from "../../resources/interfaces/router"
import Contract from "./contract"
// SVG
import { ReactComponent as SVGIcon } from "../../assets/svg/exit.svg"

export default (props: ViewProps) => {
  return (
    <main>
      <Article title="Контракт обмена">
        Отдаёте <em>3 или более</em> предметов - получаете рандомный <br />
        предмет исходя из стоимости вашего контракта
      </Article>
      <Contract />
      <Features>
        <Features.Feature title="Открывайте кейсы" icon={<SVGIcon />} />
        <Features.Feature title="Положите любые предметы в контракт" icon={<SVGIcon />} />
        <Features.Feature title="Получите рандомный предмет" icon={<SVGIcon />} />
        <Features.Feature title="Получите предмет от нашего бота или продайте сайту по цене Steam" icon={<SVGIcon />} />
      </Features>
    </main>
  )
}