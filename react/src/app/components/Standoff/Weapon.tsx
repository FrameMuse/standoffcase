/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

// SCSS
import '../../../assets/scss/components/weapon.scss'
// STAFF
import Button from '../UI/Button'
import { memo, PureComponent, useLayoutEffect, useState } from 'react'
import { WeaponDropProps } from '../../../resources/interfaces/weapon'
import { classWithModifiers, getWeaponImage } from '../../../resources/utils'
import TriangleSVG from '../../../assets/svg/triangle'

// const SVGTriangle = memo(TriangleSVG)

type WeaponPropsRequireItemOnly = Partial<Omit<WeaponDropProps, "item">> & Pick<WeaponDropProps, "item">

export interface WeaponAbstractProps extends WeaponPropsRequireItemOnly {
  priceColor?: "green" | "red" | null
}

abstract class WeaponAbstract<P = {}, S = {}, SS = {}> extends PureComponent<WeaponAbstractProps & P, S, SS> {
  modifiers: Array<string | null | undefined> = []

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

      default:
        return null
    }
  }

  /**
   * @returns a number which determines rarity
   */
  get trianglesCount() {
    switch (this.props.item.class_name.toLowerCase()) {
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

  abstract renderTop(): JSX.Element

  render() {
    const item = this.props.item
    const modifiers: Array<string | null | undefined> = [item.class_name.toLowerCase()]

    this.modifiers.push(this.props.priceColor) // Price color
    this.modifiers.push(item.class_name.toLowerCase()) // Rariry

    return (
      <div className={classWithModifiers("weapon", modifiers)}>
        <div className="weapon__layout">
          {this.renderTop()}
          <div className="weapon-image">
            <div className="weapon-image__triangle">
              <TriangleSVG />
            </div>
            <img src={getWeaponImage(item.id)} alt="weapon image" className="weapon-image__image" />
          </div>
          {this.renderBottom()}
        </div>
      </div>
    )
  }


  renderBottom() {
    const item = this.props.item
    return (
      <div className="weapon__bottom">
        <div className="weapon__label">
          <span className="weapon__name">{item.name}</span>
          <TextOverflow className="weapon-subname">{item.subname}</TextOverflow>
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
        <TriangleSVG key={"TriangleSVG_" + index} />
      ))
    )
  }
}

export interface WeaponComponentProps<WP> {
  action?: [string, (weapon: WeaponDropProps & WeaponPropsRequireItemOnly) => void]
}

class Weapon<WP extends WeaponPropsRequireItemOnly = WeaponPropsRequireItemOnly> extends WeaponAbstract<WeaponComponentProps<WP>> {
  renderTop() {
    const item = this.props.item
    // const [actionName, actionCallback] = this.props.action || ["", () => { }]
    const actionName = this.props.action?.[0] || ""
    const actionCallback = this.props.action?.[1] || (() => { })

    if (this.props.action) {
      this.modifiers.push("green")
      this.modifiers.push("right-coll")
    }

    return (
      <div className="weapon-top">
        <div className="weapon-top__info">
          <div className="weapon-top__row">
            <div className={classWithModifiers("weapon__price", this.modifiers)}>{item.price.toPrice()}</div>
            {this.props.action && (
              <Button className="button--left-coll weapon-top__sell" onClick={() => actionCallback(this.props as any)}>{actionName}</Button>
            )}
          </div>
        </div>
        {this.status && <span className={classWithModifiers("weapon__status", this.modifiers)}>{this.status}</span>}
      </div>
    )
  }
}

export type WeaponProps = Weapon["props"]

export class WeaponDrop extends Weapon<WeaponDropProps> { }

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

export default memo(Weapon)
