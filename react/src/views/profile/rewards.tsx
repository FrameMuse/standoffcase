/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

// SCSS
import "../../assets/scss/views/profile/rewards.scss"
// IMAGES
import { ReactComponent as SVGArrow } from "../../assets/svg/arrow.svg"
import OpenCaseBluePNG from "../../assets/images/icons/open-case-blue.png";
import chevronsUpSVG from "../../assets/svg/chevrons-up.svg";
import cornerRightUpSVG from "../../assets/svg/corner-right-up.svg";
import fillTextSVG from "../../assets/svg/fill-text.svg";

import { UserRewardsRequest } from "app/api/requests";
import { Component, Fragment, useContext } from "react";
import { getCaseImage, getWeaponImage } from "resources/utils";
import { ProfileContext } from ".";
import Loader from "../../app/components/other/Loader";
import Translation from "../../app/controllers/Translation";
import Skeleton from "../../app/skeletons/skeleton";
import useTranslation from "../../resources/hooks/useTranslation";
import { RegularObject } from "../../resources/interfaces/Object";

class Rewards extends Component {
  render() {
    return (
      <div className="rewards">
        <div className="rewards__arrow rewards__arrow--left">
          <div className="rewards__icon">
            <SVGArrow />
          </div>
        </div>
        <RewardsContainer />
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
  value: (string | number | undefined)[]
  desc: string
}

function Reward({ image, value: rawValue, desc }: RewardProps) {
  const { loading } = useContext(ProfileContext)
  const value = rawValue.map(formatValue)

  function formatValue(value?: string | number) {
    return (value ?? 0).toLocaleString()
  }

  return (
    <div className="rewards__reward">
      {loading ? (
        <Skeleton width="5.5em" height="5em" />
      ) : (
        <img src={image} alt="reward" className="rewards__image" />
      )}
      <span className="rewards__value">{loading ? <Skeleton /> : value.toString().replace(/,/g, " / ")}</span>
      <p className="rewards__desc">{desc}</p>
    </div>
  )
}

function RewardsContainer() {
  const views = useTranslation(trans => trans.views)
  const cases = useTranslation(trans => trans.cases)

  const { payload } = useContext(ProfileContext)

  const rewards = payload?.rewards
  const caseTrans = cases[rewards?.bestCase?.id || 0] || {}

  return (
    <div className="rewards__inner">
      <Reward image={OpenCaseBluePNG} value={[rewards?.cases]} desc={views.profile.rewards.cases} />
      <Reward image={fillTextSVG} value={[rewards?.contracts]} desc={views.profile.rewards.contracts} />
      <Reward image="/assets/images/rank.png" value={[rewards?.battles?.win, rewards?.battles?.lose, rewards?.battles?.draw]} desc={views.profile.rewards.battles} />
      <Reward image={chevronsUpSVG} value={[rewards?.upgrades?.win, rewards?.upgrades?.lose]} desc={views.profile.rewards.cases} />

      <Reward image={getCaseImage(rewards?.bestCase?.id || 0)} value={[caseTrans.title]} desc={views.profile.rewards.bestCase} />
      <Reward image={getWeaponImage(rewards?.bestItemCases?.id || 0)} value={[rewards?.bestItemCases?.subname]} desc={views.profile.rewards.bestDrop} />
      {/* NEW */}
      <Reward image={getWeaponImage(rewards?.bestItemUpgrades?.id || 0)} value={[rewards?.bestItemUpgrades?.subname]} desc="Лучший дроп апгрейда" />
      <Reward image={getWeaponImage(rewards?.bestItemContracts?.id || 0)} value={[rewards?.bestItemContracts?.subname]} desc="Лучший дроп контракта" />
      <Reward image={getCaseImage(rewards?.bestCaseBattles?.id || 0)} value={[cases[rewards?.bestCaseBattles?.id || 0]?.title]} desc="Любимый кейс сражения" />
      {rewards?.bestItemBattles && (
        <Reward image={getWeaponImage(rewards.bestItemBattles.id)} value={[rewards?.bestItemBattles?.subname]} desc="Лучший дроп сражения" />
      )}
    </div>
  )
}

export default Rewards
