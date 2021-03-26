/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { WeaponItemProps } from "../../../resources/interfaces/weapon"
import Weapon from "./Weapon"
// SCSS
import "../../../assets/scss/components/contract-box.scss"

export default function ContractBox(props: { weapon: WeaponItemProps, price: number, list: number[] }) {
  return (
    <div className="contract-box">
      <div className="contract-box__inner">
        <div className="contract-box__weapon">
          <Weapon item={props.weapon} />
        </div>
        <div className="contract-box__list">
          {[...props.list, ...Array(8 - props.list.length)].map((id, index) => (
            <div className="contract-box__square" key={"weapon_image_" + index}>
              {id && <img src={"/assets/images/weapon/" + id + ".png"} alt="contract weapon" className="contract-box__image" />}
            </div>
          ))}
        </div>
      </div>
      <div className="contract-box__text">Стоимость контракта <em>{props.price.toPrice()}</em></div>
    </div>
  )
}
