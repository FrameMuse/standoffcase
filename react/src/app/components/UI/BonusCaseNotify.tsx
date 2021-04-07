/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

// SCSS
import "assets/scss/components/bonus-case-notify.scss"
// STAFF
import { getCaseImage } from "resources/utils";

export default function BonusCaseNotify() {
  return (
    <div className="bonus-case-notify">
      <img src={getCaseImage(1)} alt="case" className="bonus-case-notify__case" />
      <div className="bonus-case-notify__article">
        <div className="bonus-case-notify__title">Бонусный кейс каждые 2 часа</div>
        <p className="bonus-case-notify__desc">
          До появления бонусного кейса
          осталось 30м12с
        </p>
      </div>
      <div className="bonus-case-notify__buttons">
        <div className="bonus-case-notify-mark">
          <span className="bonus-case-notify-mark__mark">?</span>
        </div>
        <div className="bonus-case-notify-mark">
          <span className="bonus-case-notify-mark__mark">&#10006;</span>
        </div>
      </div>
    </div>
  )
}
