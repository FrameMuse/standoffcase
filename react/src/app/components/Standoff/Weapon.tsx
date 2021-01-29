/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import Price from '../../helpers/Price'
import ButtonTool from '../UI/ButtonTool'
import { memo } from 'react'
import { WeaponParams, WeaponProps } from '../../../resources/interfaces/weapon'
import { classWithModifiers } from '../../../resources/utils'
import { getRarityIndex } from './RaritySelector'
// SCSS
import '../../../assets/scss/components/weapon.scss'
// SVG
import { ReactComponent as SVGTriangle } from '../../../assets/svg/triangle.svg'
// import SvgUse from '../formatting/svg'
// const SVGTriangle = memo(TriangleSVG)

function Weapon(props: WeaponProps & WeaponParams) {
  const image = "/assets/images/weapon/" + props.id + ".png"
  
  const modifiers: string[] = []

  modifiers.push("green")

  if (props.type === "action") {
    modifiers.push("right-coll")
  }

  return (
    <div className={classWithModifiers("weapon", [props.class_name?.toLowerCase()])}>
      <div className="weapon__layout">
        <div className="weapon__top">
          <div className={classWithModifiers("weapon__price", modifiers)}>{props.price.toPrice()}</div>
          {props.type === "status" && <span className="weapon__status">Продано</span>}
          {props.type === "action" && (
            <ButtonTool padding="0em 1em" type="left-coll" onClick={() => props.action?.[1](props)}>{props.action?.[0]}</ButtonTool>
          )}
        </div>
        <div className="weapon-image">
          <div className="weapon-image__triangle">
            <SVGTriangle />
            {/* <SvgUse href={TriangleSVG} suffix="svg-icon" /> */}
          </div>
          <img src={image} alt="weapon image" className="weapon-image__image" />
        </div>
        <div className="weapon__bottom">
          <div className="weapon__label">
            <span className="weapon__name">{props.name}</span>
            <span className="weapon__skin">{props.subname}</span>
          </div>
          <div className="weapon__rarity">
            {[...Array(getRarityIndex(props.class_name))].map((_, index) => (
              <SVGTriangle key={"TriangleSVG_" + index} />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Weapon
