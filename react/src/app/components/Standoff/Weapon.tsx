/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import Button from '../UI/Button'
import { memo, PureComponent, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { WeaponParams, WeaponProps } from '../../../resources/interfaces/weapon'
import { classWithModifiers, getWeaponImage } from '../../../resources/utils'
import { getRarityIndex } from './RaritySelector'
// SCSS
import '../../../assets/scss/components/weapon.scss'
// SVG
import { ReactComponent as TriangleSVG } from '../../../assets/svg/triangle.svg'
import { ClientAPI } from '../../api/client'
import { fetchWithdrawCreate } from '../../api/actions'
import Popup from '../../controllers/Popup'
import WithdrawPopup, { Skin } from '../popup/common/WithdrawPopup'
// import SvgUse from '../formatting/svg'
const SVGTriangle = memo(TriangleSVG)

class Weapon extends PureComponent<WeaponProps & WeaponParams> {
  get status() {
    switch (this.props.status) {
      // case 1:
      //   return "Продан"
      case 2:
        return "Продано"
      // case 3:
      //   return "Продан"
      // case 4:
      //   return "Продан"
      // case 5:
      //   return "Продан"
      case 6:
        return "Выведен"
    }
  }

  /**
   * @returns a number which refers to rarity
   */
  get trianglesCount() {
    switch (this.props.class_name.toLowerCase()) {
      case "common":
      case "uncommon":
        return 1

      case "rare":
      case "epic":
        return 2

      case "legendary":
      case "arcane":
        return 3

      default:
        return 0
    }
  }

  requestWithdraw() {

    const promise = new Promise<boolean>(resolve => {
      Popup.open(WithdrawPopup, {
        weapon: this.props,
        onSubmit: (skin: Skin, randomPrice: number) => {
          ClientAPI
            .query(fetchWithdrawCreate(this.props.id, skin.weapon.id, randomPrice))
            .then(({ payload }) => {
              const success = payload?.success || false
              resolve(success)
            })
        }
      })
    })

    this.props.onWithdraw && this.props.onWithdraw(this.props, promise)

    return promise
  }

  render() {
    const modifiers: Array<string | undefined> = [this.props.class_name?.toLowerCase()]

    if (this.props.priceColor) {
      modifiers.push(this.props.priceColor)
    }

    return (
      <div className={classWithModifiers("weapon", modifiers)}>
        <div className="weapon__layout">
          {this.renderTop()}
          <div className="weapon-image">
            <div className="weapon-image__triangle">
              <SVGTriangle />
              {/* <SvgUse href={TriangleSVG} suffix="svg-icon" /> */}
            </div>
            <img src={getWeaponImage(this.props.id)} alt="weapon image" className="weapon-image__image" />
          </div>
          {this.renderBottom()}
        </div>
      </div>
    )
  }

  renderTop() {
    const modifiers: string[] = []

    if (this.props.priceColor) {
      modifiers.push(this.props.priceColor)
    }

    if (this.props.type === "action" && !this.status) {
      modifiers.push("green")
      modifiers.push("right-coll")
    }

    return (
      <div className="weapon-top">
        <div className="weapon-top__info">
          <div className="weapon-top__row">
            <div className={classWithModifiers("weapon__price", modifiers)}>{this.props.price.toPrice()}</div>
            {this.props.type === "action" && !this.status && (
              <Button className="button--left-coll weapon-top__sell" onClick={() => this.props.action?.[1](this.props)}>{this.props.action?.[0]}</Button>
            )}
          </div>
          {this.props.withdraw && !this.status && <Button className="weapon-top__withdraw" onClick={() => this.requestWithdraw()}>Получить скин</Button>}
        </div>
        {this.status && <span className={classWithModifiers("weapon__status", modifiers)}>{this.status}</span>}
      </div>
    )
  }

  renderBottom() {
    return (
      <div className="weapon__bottom">
        <div className="weapon__label">
          <span className="weapon__name">{this.props.name}</span>
          <TextOverflow className="weapon-subname">{this.props.subname}</TextOverflow>
        </div>
        <div className="weapon__rarity">
          {this.renderTriangles()}
        </div>
      </div>
    )
  }

  renderTriangles() {
    return (
      [...Array(this.trianglesCount)].map((_, index) => (
        <SVGTriangle key={"TriangleSVG_" + index} />
      ))
    )
  }
}

function TextOverflow({ className, children }: { className: string; children: string }) {
  const [inner, setInner] = useState<HTMLSpanElement | null>(null)
  const [isOutOfLine, setIsOutOfLine] = useState(false)
  useLayoutEffect(() => {
    if (inner) {
      const childWidth = inner.offsetWidth
      const parrent = inner.parentElement
      if (parrent) {
        const parrentWidth = parrent.offsetWidth
        setIsOutOfLine(childWidth > parrentWidth)
      }
    }
  }, [inner])
  return (
    <div className={className}>
      <span className={classWithModifiers(className + "__inner", [isOutOfLine && "out-of-line"])} ref={setInner}>{isOutOfLine ? children + " " + children : children}</span>
    </div>
  )
}

export default Weapon
