/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { WeaponProps } from "../../../resources/interfaces/weapon"
import Icon from "../UI/Icon"
import Weapon from "./Weapon"
// SCSS
import "../../../assets/scss/components/upgrade-box.scss"

const weapon: WeaponProps = {
  name: "AWP",
  skin: "Asiimov",
  image: "/assets/images/awp.png",
  price: 85.37,
  rarity: "legendary"
}

export default function UpgradeBox() {
  return (
    <div className="upgrade-box">
      <div className="upgrade-box__weapon">
        <Weapon {...weapon} />
      </div>
      <div className="upgrade-box__weapon">
        <Weapon {...weapon} />
      </div>
      <div className="upgrade-box__circle">
        <div className="upgrade-box__icon">
          <Icon name="double-arrow" />
        </div>
      </div>
    </div>
  )
}
