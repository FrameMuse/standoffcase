/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { WeaponType } from '../../../resources/interfaces/weapon'
// SCSS
import '../../../assets/scss/components/weapon.scss'
import { classWithModifiers } from '../../../resources/utils'
// SVG
import { ReactComponent as TriangleSVG } from '../../../assets/svg/triangle.svg'
import Price from '../../helpers/Price'

function Weapon(props: WeaponType) {
  const price = new Price(props.price)
  return (
    <div className={classWithModifiers("weapon", [props.rarity])}>
      <div className="weapon__layout">
        <div className="weapon__top">
          <div className="weapon__price">{price.toString()}</div>
        </div>
        <div className="weapon-image">
          <div className="weapon-image__triangle">
            <TriangleSVG />
          </div>
          <img src="/assets/images/awp.png" alt="weapon image" className="weapon-image__image" />
        </div>
        <div className="weapon__bottom">
          <div className="weapon__label">
            <span className="weapon__name">{props.name}</span>
            <span className="weapon__skin">{props.skin}</span>
          </div>
          <div className="weapon__rarity">
            <TriangleSVG />
            <TriangleSVG />
            <TriangleSVG />
          </div>
        </div>
      </div>
    </div>
  )
}

export default Weapon
