/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { Person } from "../../../resources/interfaces/user";
import { classWithModifiers, getCaseImage, getWeaponImage } from "../../../resources/utils";
import { BattleItem } from "../../../views/profile/battles";

// IMAGES
import VSLogo from "../../../assets/images/vs1.png"
// SCSS
import "../../../assets/scss/components/battle-box.scss"
import Weapon from "./Weapon";

export interface BattleBoxProps {
  id: number,
  case_id: number
  owner_id: number
  user_id: number
  status: number
  creator: Person
  opponent: Person
  items: [BattleItem, BattleItem]
}

export default function BattleBox({ case_id, status, creator, opponent, items }: BattleBoxProps) {
  const modifiers: string[] = []
  const [creatorWeapon, opponentWeapon] = items

  if (status === 0) {
    modifiers.push("red")
  }

  if (status === 1) {
    modifiers.push("green")
  }

  return (
    <div className="battle-box">
      <div className="battle-box-header">

        <div className="battle-box-user">
          <img src={creator.photo} alt="creator's avatar" className="battle-box-user__image"/>
          <div className="battle-box-user__name">{creator.firstname}</div>
          <div className={classWithModifiers("battle-box-user__circle", modifiers)} />
        </div>

        <div className="battle-box-header__logo">
          <img src={VSLogo} alt="versus logo" className="battle-box-header__vs-logo"/>
          <div className="battle-box-case">
            <img src={getCaseImage(case_id)} alt="weapon image" className="battle-box-case__image"/>
            <div className="battle-box-case__price">{(123).toPrice()}</div>
          </div>
        </div>

        <div className="battle-box-user" style={{ direction: "rtl" }}>
          <img src={opponent?.photo} alt="opponent's avatar" className="battle-box-user__image"/>
          <div className="battle-box-user__name">{opponent?.firstname}</div>
          <div className={classWithModifiers("battle-box-user__circle", modifiers)} />
        </div>

      </div>

      <div className="battle-box__container">
        <div className="battle-box__weapon">
          {creatorWeapon?.item && <Weapon {...creatorWeapon.item} />}
        </div>
        <div className="battle-box__weapon">
          {opponentWeapon?.item && <Weapon {...opponentWeapon.item} />}
        </div>
      </div>
    </div>
  )
}
