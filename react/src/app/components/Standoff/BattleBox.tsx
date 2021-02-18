/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

// IMAGES
import VSLogo from "../../../assets/images/vs1.png"
// SCSS
import "../../../assets/scss/components/battle-box.scss"
// STAFF
import { Person } from "../../../resources/interfaces/user";
import BrowserHistory from "../../../resources/stores/BrowserHistory";
import { classWithModifiers, getCaseImage } from "../../../resources/utils";
import { BattleItem } from "../../../views/profile/battles";
import Button from "../UI/Button";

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

export default function BattleBox({ id, case_id, status, creator, opponent, items }: BattleBoxProps) {
  const creatorModifiers: string[] = []
  const opponentModifiers: string[] = []
  const [creatorWeapon, opponentWeapon] = items
  
  function rejoin() {
    BrowserHistory.push("/battles/playing", {
      battle_id: id,
      ownerItem: creatorWeapon
    })
  }


  switch (status) {
    case 1:
      
      creatorModifiers.push("win")
      opponentModifiers.push("lose")
      break;

    case 2:

      creatorModifiers.push("lose")
      opponentModifiers.push("win")
      break;
    
    case 3:

      creatorModifiers.push("draw")
      opponentModifiers.push("draw")
      break;
  
    default:
      break;
  }

  return (
    <div className="battle-box">
      <div className="battle-box-header">

        <div className="battle-box-user">
          <img src={creator.photo} alt="creator's avatar" className="battle-box-user__image"/>
          <div className="battle-box-user__name">{creator.firstname}</div>
          <div className={classWithModifiers("battle-box-user__circle", creatorModifiers)} />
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
          <div className={classWithModifiers("battle-box-user__circle", opponentModifiers)} />
        </div>

      </div>

      {status === 0 && (
        <div className="battle-box__container">
          <Button onClick={rejoin} className="battle-box__join-button">Присоединиться</Button>
        </div>
      )}

      {status > 0 && (
        <div className="battle-box__container">
          <div className="battle-box__weapon">
            {creatorWeapon && <Weapon {...creatorWeapon.item} />}
          </div>
          <div className="battle-box__weapon">
            {opponentWeapon && <Weapon {...opponentWeapon.item} />}
          </div>
        </div>
      )}
    </div>
  )
}
