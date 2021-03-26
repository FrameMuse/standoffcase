/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

// SCSS
import "../../../assets/scss/components/upgrade-box.scss"
// STAFF
import { WeaponItemProps } from "../../../resources/interfaces/weapon"
import Icon from "../UI/Icon"
import Weapon from "./Weapon"

export interface UpgradeProps {
  price: number,
  result: number,
  upgrade_to: WeaponItemProps,
  for_upgrade: {
    item_id: number,
    upgrade_id: number,
    item: WeaponItemProps
  } | null
}

export default function UpgradeBox(props: UpgradeProps) {
  return (
    <div className="upgrade-box">
      <div className="upgrade-box__weapon">
        {props.for_upgrade?.item ? <Weapon {...props.for_upgrade} /> : props.price}
      </div>
      <div className="upgrade-box__weapon">
        <Weapon item={props.upgrade_to} priceColor={props.result ? undefined : "red"} />
      </div>
      <div className="upgrade-box__circle">
        {props.result ? (
          <div className="upgrade-box__icon">
            <Icon name="double-arrow" />
          </div>
        ) : "X"}
      </div>
    </div>
  )
}
