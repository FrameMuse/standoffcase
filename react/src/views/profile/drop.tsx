/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

// Images
import OpenCaseBluePNG from "../../assets/images/icons/open-case-blue.png";
import chevronsUpSVG from "../../assets/svg/chevrons-up.svg";
import cornerRightUpSVG from "../../assets/svg/corner-right-up.svg";
import fillTextSVG from "../../assets/svg/fill-text.svg";
// STAFF
import { WeaponComponent } from '../../app/components/Standoff/Weapon'
import { classWithModifiers } from '../../resources/utils'
import Hint from "../../app/components/UI/Hint";
import { WeaponDropProps } from "../../resources/interfaces/weapon";
import Standoff from "../../app/controllers/Standoff";
import Popup from "../../app/controllers/Popup";
import WithdrawPopup from "../../app/components/popup/common/WithdrawPopup";
import Button from "../../app/components/UI/Button";
import { Fragment } from "react";
import ConfirmPopup from "../../app/components/popup/common/ConfirmPopup";

export default class ProfileDrop extends WeaponComponent<WeaponDropProps & { shouldRemoveDrop: (weaponDrop: WeaponDropProps) => void }> {
  sellDrop() {
    Popup.open(ConfirmPopup, {
      onSubmit: () => {
        Standoff
          .sell(this.props.id)
          .then(() => this.props.shouldRemoveDrop(this.props))
      }
    })
  }

  WithdrawDrop() {
    Popup.open(WithdrawPopup, {
      weaponDrop: this.props,
      onWithdraw: () => {
        this.props.shouldRemoveDrop(this.props)
      }
    })
  }

  renderTop() {
    const item = this.props.item

    const firstIconModifiers: string[] = []
    const secondIconModifiers: string[] = []

    if (this.props.id & 1) {
      firstIconModifiers.push("locked")
    }

    return (
      <div className="weapon-top">
        <div className="weapon-top__info">
          <div className="weapon-top__row">
            <button className="weapon-price" onClick={() => this.sellDrop()}>
              <span className="weapon-price__text">{item.price.toPrice()}</span>
            </button>
            <Hint y="4.75em" bottom>
              <p>Продать предмет</p>
            </Hint>
          </div>
          <div className="weapon-top__corner">
            <button className={classWithModifiers("weapon-icon", firstIconModifiers)} disabled={firstIconModifiers.includes("locked")} onClick={() => this.sellDrop()}>
              <img src={cornerRightUpSVG} className="icon" />
            </button>
            {firstIconModifiers.includes("locked") ? (
              <Hint y="4.75em" bottom>
                <p>Предмет выведен</p>
              </Hint>
            ) : (
              <Hint y="4.75em" bottom>
                <p>Продать предмет</p>
              </Hint>
            )}
            <div className={classWithModifiers("weapon-icon", secondIconModifiers)}>
              <img src={OpenCaseBluePNG} className="icon" />
            </div>
            <Hint y="4.75em" right bottom>
              <p>Выпало из кейса</p>
            </Hint>
          </div>
        </div>
      </div>
    )
  }

  renderBottom() {
    return (
      <Fragment>
        {super.renderBottom()}
        <div className="weapon-overlap">
          <Button className="weapon-overlap__withdraw" onClick={() => this.WithdrawDrop()}>Получить скин</Button>
        </div>
      </Fragment>
    )
  }
}
