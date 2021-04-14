/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

// SCSS
import Popup from "app/controllers/Popup";
import "assets/scss/components/bonus-case-notify.scss"
// STAFF
import useTranslation from "resources/hooks/useTranslation";
import { getCaseImage } from "resources/utils";
import BonusCasePopup from "../popup/common/BonusCasePopup";

export default function BonusCaseNotify() {
  const bonus = useTranslation(trans => trans.popup.bonus)
  return (
    <div className="bonus-case-notify">
      <img src={getCaseImage(1)} alt="case" className="bonus-case-notify__case" />
      <div className="bonus-case-notify__article">
        <div className="bonus-case-notify__title">{bonus.title}</div>
        <p className="bonus-case-notify__desc">
          {bonus.desc}
        </p>
      </div>
      <div className="bonus-case-notify__buttons">
        <div className="bonus-case-notify-mark" onClick={() => Popup.open(BonusCasePopup, { id: 1, time: "" })}>
          <span className="bonus-case-notify-mark__mark">?</span>
        </div>
        <div className="bonus-case-notify-mark">
          <span className="bonus-case-notify-mark__mark">&#10006;</span>
        </div>
      </div>
    </div>
  )
}
