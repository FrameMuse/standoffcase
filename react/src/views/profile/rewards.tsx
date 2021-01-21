/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { Component } from "react";
// SCSS
import "../../assets/scss/views/profile/rewards.scss"
// SVG
import { ReactComponent as SVGArrow } from "../../assets/svg/arrow.svg"

class Rewards extends Component {
  render() {
    return (
      <div className="rewards">
        <div className="rewards__arrow rewards__arrow--left">
          <div className="rewards__icon">
            <SVGArrow />
          </div>
        </div>
        <div className="rewards__inner">
          <Reward image="/assets/images/rank.png" value={15793} desc="Всего кейсов октрыто" />
          <Reward image="/assets/images/rank.png" value={15793} desc="Всего кейсов октрыто" />
          <Reward image="/assets/images/rank.png" value={15793} desc="Всего кейсов октрыто" />
          <Reward image="/assets/images/rank.png" value={15793} desc="Всего кейсов октрыто" />
          <Reward image="/assets/images/rank.png" value={15793} desc="Всего кейсов октрыто" />
          <Reward image="/assets/images/rank.png" value={15793} desc="Всего кейсов октрыто" />
          <Reward image="/assets/images/rank.png" value={15793} desc="Всего кейсов октрыто" />
        </div>
        <div className="rewards__arrow rewards__arrow--right">
          <div className="rewards__icon">
            <SVGArrow />
          </div>
        </div>
      </div>
    )
  }
}

interface RewardProps {
  image: string
  value: number
  desc: string
}

function Reward({ image, value, desc }: RewardProps) {
  return (
    <div className="rewards__reward">
      <img src={image} alt="reward" className="rewards__image" />
      <span className="rewards__value">{value.toLocaleString()}</span>
      <p className="rewards__desc">{desc}</p>
    </div>
  )
}

export default Rewards
