/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

// SCSS
import Popup from "app/controllers/Popup";
import "assets/scss/components/bonus-case-notify.scss"
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
// STAFF
import useTranslation from "resources/hooks/useTranslation";
import { getCaseImage } from "resources/utils";
import { BonusAccessPoint } from "routes/origin";
import BonusCasePopup from "../popup/common/BonusCasePopup";

const TIMER_TIMEOUT = 200
function TimerUpdater({ date }: { date: Date | string | number }) {
  const [value, setValue] = useState(new Date(date))
  const time = value.toLocaleDateTime().split(",")[1]
  useEffect(() => {
    const timeout = setTimeout(() => {
      setValue(new Date(new Date(date).getTime() - Date.now()))
    }, TIMER_TIMEOUT)

    return () => {
      clearTimeout(timeout)
    }
  })
  return <>{time}</>
}

export default function BonusCaseNotify() {
  const user = useSelector(state => state.user)
  const bonus = useTranslation(trans => trans.popup.bonus)

  if (!user.bonusCase) {
    return null
  }

  return (
    <div className="bonus-case-notify">
      <div>
        <img src={getCaseImage(user.bonusCase.case_id)} alt="case" className="bonus-case-notify__case" />
        <Link className="ghost" to={"/bonus!" + BonusAccessPoint} />
      </div>
      <div className="bonus-case-notify__article">
        <div className="bonus-case-notify__title">{bonus.title}</div>
        <p className="bonus-case-notify__desc">
          {bonus.desc}
          {user.bonusCase.started_at && (
            <TimerUpdater date={user.bonusCase.started_at} />
          )}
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
