/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { User } from "../../../resources/interfaces/user"
import Button from "./Button"
// SCSS
import "../../../assets/scss/components/mini-account.scss"

function MiniAccount(props: { user: User }) {
  return (
    <div className="mini-account">
      <div className="mini-account__label">
        <span className="mini-account__text">{props.user.bonuses.toLocaleString()} Б</span>
      </div>
      <div className="mini-account__label mini-account__label--right-coll">
        <span className="mini-account__text">{props.user.balance.toLocaleString()} Р</span>
      </div>
      <Button type="left-coll" color="green">Пополнить баланс</Button>
    </div>
  )
}

export default MiniAccount
