/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { memo } from 'react'
import Price from '../../helpers/Price'
import { WeaponProps } from '../../../resources/interfaces/weapon'
import { classWithModifiers } from '../../../resources/utils'
// SCSS
import '../../../assets/scss/components/weapon.scss'
// SVG
import { ReactComponent as TriangleSVG } from '../../../assets/svg/triangle.svg'
// import SvgUse from '../formatting/svg'

function Weapon(props: WeaponProps) {
  const price = new Price(props.price)
  const image = "https://" + "standoff-case.ru" + "/weapon/" + props.id +".png"
  // const image = "https://" + window.location.hostname + "/weapon/" + props.id +".png"
  return (
    <div className={classWithModifiers("weapon", [props.class_name?.toLowerCase()])}>
      <div className="weapon__layout">
        <div className="weapon__top">
          <div className="weapon__price weapon__price--green1">{price.toString()}</div>
        </div>
        <div className="weapon-image">
          <div className="weapon-image__triangle">
            <TriangleSVG />
            {/* <SvgUse href={TriangleSVG} suffix="svg-icon" /> */}
          </div>
          <img src={props.id ? image : "/assets/images/awp.png"} alt="weapon image" className="weapon-image__image" />
        </div>
        <div className="weapon__bottom">
          <div className="weapon__label">
            <span className="weapon__name">{props.name}</span>
            <span className="weapon__skin">{props.subname}</span>
          </div>
          <div className="weapon__rarity">
            <TriangleSVG />
            <TriangleSVG />
            <TriangleSVG />
            {/* <SvgUse href={TriangleSVG} suffix="svg-icon" />
            <SvgUse href={TriangleSVG} suffix="svg-icon" />
            <SvgUse href={TriangleSVG} suffix="svg-icon" /> */}
          </div>
        </div>
      </div>
    </div>
  )
}

export default memo(Weapon)
