/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

// SCSS
import "../../assets/scss/views/bonuses.scss"
// STAFF
import ButtonTool from "../../app/components/UI/ButtonTool"
import Popup from "../../app/controllers/Popup"
import WeaponRejectedPopup from "../../app/components/popup/common/WeaponRejectedPopup"
import WithdrawErrorPopup from "../../app/components/popup/errors/WithdrawErrorPopup"
import WhatIsBonusPopup from "../../app/components/popup/common/WhatIsBonusPopup"

export default function Bonuses() {
  return (
    <div className="bonuses">
      <div className="bonuses__bonus">
        <div className="bonuses__info">
          <h3 className="bonuses__title">Ежедневный бонус</h3>
          <p className="bonuses__desc">
            Ежедневный бонус от 1 до 2500 рублей <br />
            каждые 24 часа. Увеличивайте уровень <br />
            и повышайте свой бонус.
          </p>
        </div>
        <ButtonTool type="magic" color="yellow" onClick={() => Popup.open(WhatIsBonusPopup)}>Получить бонус</ButtonTool>
      </div>
      <div className="bonuses__bonus">
        <div className="bonuses__info">
          <h3 className="bonuses__title">Разовый бонус</h3>
          <p className="bonuses__desc">
            Разовый бонус дается за выполнение <br />
            определенных требований. Получить <br />
            его можно только один раз.
          </p>
        </div>
        <ButtonTool type="magic" color="yellow" onClick={() => Popup.open(WeaponRejectedPopup)}>Получить бонус</ButtonTool>
      </div>
      <div className="bonuses__bonus">
        <div className="bonuses__info">
          <h3 className="bonuses__title">1 000 рублей на баланс</h3>
          <p className="bonuses__desc">
            Розыгрыш 1 000 рублей на баланс <br />
            сайта! Участвуй и побеждай!
          </p>
        </div>
        <ButtonTool type="magic" color="yellow" onClick={() => Popup.open(WithdrawErrorPopup, { value: 25 })}>Получить бонус</ButtonTool>
      </div>
    </div>
  )
}
