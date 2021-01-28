/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import useTranslation from "../../../resources/hooks/useTranslation"
import { User } from "../../../resources/interfaces/user"
import ButtonTool from "../UI/ButtonTool"
// SCSS
import "../../../assets/scss/components/mini-account.scss"
import Price from "../../helpers/Price"

function MiniAccount(props: User) {
  useTranslation()
  return (
    <div className="mini-account">
      <div className="mini-account__label">
        <span className="mini-account__text">{props.bonuses.toLocaleString()} Б</span>
      </div>
      <div className="mini-account__label mini-account__label--right-coll">
        <span className="mini-account__text">{Price.convertAndFormat(props.balance)}</span>
      </div>
      <ButtonTool type="left-coll" color="green" padding="1.25em">Пополнить баланс</ButtonTool>
    </div>
  )
}

export default MiniAccount
