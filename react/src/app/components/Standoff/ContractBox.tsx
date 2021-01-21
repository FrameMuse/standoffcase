/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { WeaponProps } from "../../../resources/interfaces/weapon"
import Icon from "../UI/Icon"
import Weapon from "./Weapon"
// SCSS
import "../../../assets/scss/components/contract-box.scss"
import Price from "../../helpers/Price"

const weapon: WeaponProps = {
  name: "AWP",
  skin: "Asiimov",
  image: "/assets/images/awp.png",
  price: 85.37,
  rarity: "legendary"
}

export default function ContractBox() {
  const price = new Price(1560)
  return (
    <div className="contract-box">
      <div className="contract-box__inner">
        <div className="contract-box__weapon">
          <Weapon {...weapon} />
        </div>
        <div className="contract-box__list">
          <div className="contract-box__square">
            <img src="/assets/images/awp.png" alt="contract weapon" className="contract-box__image"/>
          </div>
          <div className="contract-box__square">
            <img src="/assets/images/awp.png" alt="contract weapon" className="contract-box__image"/>
          </div>
          <div className="contract-box__square">
            <img src="/assets/images/awp.png" alt="contract weapon" className="contract-box__image"/>
          </div>
          <div className="contract-box__square">
            <img src="/assets/images/awp.png" alt="contract weapon" className="contract-box__image"/>
          </div>
          <div className="contract-box__square">
            <img src="/assets/images/awp.png" alt="contract weapon" className="contract-box__image"/>
          </div>
          <div className="contract-box__square">
            <img src="/assets/images/awp.png" alt="contract weapon" className="contract-box__image"/>
          </div>
          <div className="contract-box__square">
            <img src="/assets/images/awp.png" alt="contract weapon" className="contract-box__image"/>
          </div>
          <div className="contract-box__square">
            <img src="/assets/images/awp.png" alt="contract weapon" className="contract-box__image"/>
          </div>
        </div>
      </div>
      <div className="contract-box__text">Стоимость контракта <em>{price.toString()}</em></div>
    </div>
  )
}
