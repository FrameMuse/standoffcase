/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { Component } from "react"
import { WeaponRarity } from "../../resources/interfaces/weapon"
import { classWithModifiers } from "../../resources/utils"
import Button from "../../app/components/UI/Button"
import Tumbler from "../../app/components/UI/Tumbler"
import Price from "../../app/helpers/Price"
// SCSS
import "../../assets/scss/views/upgrade-master.scss"
// Images
import { ReactComponent as SVGTriangle } from "../../assets/svg/triangle.svg"
import PNGPodium from "../../assets/images/podium.png"

type CasePageStatus = "waiting" | "running" | "finished"

interface UpgradeMasterState {
  status: CasePageStatus
  chance: number
}

export class UpgradeMaster extends Component<{}, UpgradeMasterState> {

  initialState: UpgradeMasterState = {
    status: "waiting",
    chance: 40
  }

  constructor(props: any) {
    super(props)

    this.state = {
      ...this.state,
      ...this.initialState
    }
  }

  run() {
    this.setStatus("running")
  }

  finish() {
    // this.setStatus("finished")
    this.reset()
  }

  setStatus(status: CasePageStatus) {
    this.setState({ status })
  }

  reset() {
    this.setState(this.initialState)
  }

  render() {
    return (
      <div className="upgrade">
        <div className="upgrade__container">
          {this.renderGivenWeapon()}
          {this.renderCircle()}
          {this.renderUpgradedWeapon()}
        </div>
        <div className="upgrade__actions">
          <input type="range" min="0" max="100" defaultValue="40" step="1" onInput={e => this.setState({ chance: Number(e.currentTarget.value) })} />
          <Tumbler first="Использовать баланс" last="Использовать скины" />
          <Button type="magic" color="yellow" onClick={() => this.run()}>Апгрейд</Button>
        </div>
      </div>
    )
  }

  renderCircle() {
    const { status, chance } = this.state
    return (
      <div className={classWithModifiers("upgrade-circle", [status, chance >= 50 ? "half" : null])} style={{ "--circle-filled": chance } as any}>
        <div className="upgrade-circle__left"></div>
        <div className="upgrade-circle__right"></div>
        <div className="upgrade-circle__inner">
          <div className={classWithModifiers("upgrade-circle__arrow", [status])} onAnimationEnd={() => this.finish()} />
          <div className="upgrade-circle__chance">{chance.toFixed(1)}%</div>
          <div className="upgrade-circle__text">Вероятность успешного апгрейда</div>
        </div>
      </div>
    )
  }

  renderGivenWeapon() {
    const price = new Price(0)

    return (
      <UpgradeWeapon rarity="arcane" name={"AWP - Pizdec Vasche" && null}>
        Вы отдаёте <em>{price.toString()}</em>
      </UpgradeWeapon>
    )
  }

  renderUpgradedWeapon() {
    const price = new Price(0)

    return (
      <UpgradeWeapon rarity="arcane" name={"AWP - Pizdec Vasche" && null}>
        Вы получаете <em>{price.toString()}</em>
      </UpgradeWeapon>
    )
  }
}

interface UpgradeWeaponProps {
  name: string | null
  rarity: WeaponRarity
  children: any
}

function UpgradeWeapon(props: UpgradeWeaponProps) {
  return (
    <div className="upgrade-weapon">
      <div className="upgrade-weapon__title">{props.children}</div>
      <div className="upgrade-weapon__container">
        <img src={PNGPodium} alt="upgrade podium" className="upgrade-weapon__podium" />
        <div className={classWithModifiers("upgrade-weapon__rarity", [props.rarity])}>
          <SVGTriangle />
        </div>
        <img src="/assets/images/weapon.png" alt="upgrade weapon to give" className="upgrade-weapon__image" />
        <div className={classWithModifiers("upgrade-weapon__name", [props.name && "filled"])}>{props.name || "Пусто..."}</div>
      </div>
      <p className="upgrade-weapon__text">
        Выберите предмет, который
        <br />
        хотите отдать
      </p>
    </div>
  )
}

export default UpgradeMaster
