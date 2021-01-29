/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { Component } from "react"
import { Drop, WeaponProps } from "../../resources/interfaces/weapon"
import { classWithModifiers } from "../../resources/utils"
import ButtonTool from "../../app/components/UI/ButtonTool"
import Tumbler from "../../app/components/UI/Tumbler"
// SCSS
import "../../assets/scss/views/upgrade-master.scss"
// Images
import { ReactComponent as SVGTriangle } from "../../assets/svg/triangle.svg"
import PNGPodium from "../../assets/images/podium.png"
import { ClientAPI } from "../../app/api/client"
import { postUpgradeWeapon } from "../../app/api/actions"
import { connect, DefaultReducers } from "react-redux"

type CasePageStatus = "waiting" | "running" | "finished"

interface UpgradeMasterProps {
  drop?: Drop
  weapon?: WeaponProps
}

interface UpgradeMasterState {
  status: CasePageStatus
  chance: number
  upgradeBy: "ids" | "amount"
}

export class UpgradeMaster extends Component<UpgradeMasterProps, UpgradeMasterState> {

  initialState: UpgradeMasterState = {
    status: "waiting",
    chance: 40,
    upgradeBy: "amount"
  }

  constructor(props: any) {
    super(props)

    this.state = {
      ...this.state,
      ...this.initialState
    }
  }

  requestUpgrade(type: "ids" | "amount", upgradeWeaponId: number, value: number | number[]) {
    return ClientAPI
      .query(postUpgradeWeapon(upgradeWeaponId, { [type]: value }))
  }

  run() {
    if (this.props.drop && this.props.weapon) {
      this
        .requestUpgrade(this.state.upgradeBy, this.props.drop.id, [this.props.weapon.id] || 100)
        .then(({ payload }) => {
          this.setState({
            status: "running",
            ...payload
          })
        })
    }
  }

  finish() {
    // this.setStatus("finished")
    this.reset()
    console.log('====================================');
    console.log(this.state);
    console.log('====================================');
  }

  setStatus(status: CasePageStatus) {
    this.setState({ status })
  }

  reset() {
    this.setState(this.initialState)
  }

  getWeaponError() {
    if (!this.props.drop) {
      return "Выберите предмет, который хотите проебать"
    }

    if (!this.props.weapon) {
      return "Выберите предмет, который не хотите получить"
    }

    return null
  }

  render() {
    return (
      <div className="upgrade">
        <div className="upgrade__container">
          <UpgradeWeapon title="Вы отдаёте" error={this.getWeaponError()} weapon={this.props.drop?.item} />
          {this.renderCircle()}
          <UpgradeWeapon title="Вы получаете" error={this.getWeaponError()} weapon={this.props.weapon} />
        </div>
        <div className="upgrade__actions">
          <input type="range" min="0" max="100" defaultValue="40" step="1" onInput={e => this.setState({ chance: Number(e.currentTarget.value) })} />
          <Tumbler first="Использовать баланс" last="Использовать скины" />
          <ButtonTool type="magic" color="yellow" onClick={() => this.run()}>Апгрейд</ButtonTool>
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
}

function UpgradeWeapon({ title, weapon, error }: { title: string, weapon?: WeaponProps, error: string | null }) {
  const image = "/assets/images/weapon/" + weapon?.id + ".png"
  return (
    <div className="upgrade-weapon">
      <div className="upgrade-weapon__title">{title} {weapon?.price?.toPrice()}</div>
      <div className="upgrade-weapon__container">
        <img src={PNGPodium} alt="upgrade podium" className="upgrade-weapon__podium" />
        <div className={classWithModifiers("upgrade-weapon__rarity", [weapon?.class_name?.toLowerCase()])}>
          <SVGTriangle />
        </div>
        <img src={weapon?.id ? image : "/assets/images/weapon.png"} alt="upgrade weapon to give" className={classWithModifiers("upgrade-weapon__image", [weapon?.name && "filled"])} />
        <div className={classWithModifiers("upgrade-weapon__name", [weapon?.name && "filled"])}>{weapon?.name || "Пусто..."}</div>
      </div>
      {error && <p className="upgrade-weapon__text">{error}</p>}
    </div>
  )
}

const mapState = (state: DefaultReducers) => state.upgrade

export default connect(mapState)(UpgradeMaster)
