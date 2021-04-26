/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

// SCSS
import "../../assets/scss/views/bonuses.scss"
// STAFF
import ButtonTool from "../../app/components/UI/ButtonTool"
import Popup from "../../app/controllers/Popup"
import WhatIsBonusPopup from "../../app/components/popup/common/WhatIsBonusPopup"
import useTranslation from "resources/hooks/useTranslation"
import { Article } from "app/components/formatting/article"

export default function Bonuses() {
  const bonuses = useTranslation(trans => trans.views.bonuses)
  return (
    <div className="bonuses">
      {bonuses.list?.map((bonus, index) => (
        <div className="bonuses__bonus" key={"bonus_" + index}>
          <Article className="bonus-article" title={bonus.title}>
            {bonus.desc}
          </Article>
        </div>
      ))}
    </div>
  )
}
