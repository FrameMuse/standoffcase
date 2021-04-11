/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

// SCSS
import "../../../assets/scss/components/mini-account.scss"
// STAFF
import { useSelector } from "react-redux"
import { useHistory } from "react-router-dom"
import { User } from "../../../resources/interfaces/user"
import Popup from "../../controllers/Popup"
import WhatIsBonusPopup from "../popup/common/WhatIsBonusPopup"
import Button from "../UI/Button"

function MiniAccount(user: User) {
  const modes = useSelector(state => state.modes)
  const history = useHistory()

  return (
    <div className="mini-account">
      <div className="mini-account__label" onClick={() => Popup.open(WhatIsBonusPopup)}>
        <span className="mini-account__text">{user.bonus_balance.toLocaleString()} Б</span>
      </div>
      <div className="mini-account__label mini-account__label--right-coll">
        <span className="mini-account__text">{user.balance.toPrice()}</span>
      </div>
      <Button
        style={{ width: "24ch", justifyContent: "center" }}
        modify="left-coll"
        color={modes.demo ? "orange" : "yellow"}
        padding="1.25em"
        onClick={() => history.push("/payment")}>{modes.demo ? "Получить демо" : "Пополнить баланс"}</Button>
    </div>
  )
}

export default MiniAccount
