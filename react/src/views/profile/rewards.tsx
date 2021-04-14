/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

// SCSS
import "assets/scss/views/profile/rewards.scss"
// IMAGES
import BattlePNG from "assets/images/stats/battle.png"
import CaseDropPNG from "assets/images/stats/case_drop.png"
import CasesPNG from "assets/images/stats/cases.png"
import ContractDropPNG from "assets/images/stats/contract_drop.png"
import ContractPNG from "assets/images/stats/contract.png"
import NoAvatarPNG from "assets/images/stats/no_avatar.png"
import UpgradePNG from "assets/images/stats/upgrade.png"
import { ReactComponent as SVGArrow } from "../../assets/svg/arrow.svg"
// STAFF
import { Component, useContext } from "react";
import { classWithModifiers, getCaseImage, getWeaponImage } from "resources/utils";
import { ProfileContext } from ".";
import Skeleton from "../../app/skeletons/skeleton";
import useTranslation from "../../resources/hooks/useTranslation";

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
  desc?: string
  byWidth?: boolean
}

function Reward({ image, value: rawValue, desc, byWidth }: RewardProps) {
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
        <img src={image} alt="reward" className={classWithModifiers("rewards__image", [byWidth && "byWidth"])} />
      )}
      <span className="rewards__value">{loading ? <Skeleton /> : value.toString().replace(/,/g, " / ")}</span>
      <p className="rewards__desc">{desc || "Not translated"}</p>
    </div>
  )
}

function RewardsContainer() {
  const views = useTranslation(trans => trans.views)
  const cases = useTranslation(trans => trans.cases)

  const { payload } = useContext(ProfileContext)

  const rewards = payload?.rewards
  const caseTrans = cases[rewards?.bestCase?.id || 0]

  return (
    <div className="rewards__inner">
      <Reward image={CasesPNG} value={[rewards?.cases]} desc={views.profile?.rewards?.cases} />
      <Reward image={ContractPNG} value={[rewards?.contracts]} desc={views.profile?.rewards?.contracts} />
      <Reward image={BattlePNG} value={[rewards?.battles?.win, rewards?.battles?.lose, rewards?.battles?.draw]} desc={views.profile?.rewards?.battles} />
      <Reward image={UpgradePNG} value={[rewards?.upgrades?.win, rewards?.upgrades?.lose]} desc={views.profile?.rewards?.cases} />

      <Reward image={getCaseImage(rewards?.bestCase?.id || 0)} value={[caseTrans?.title]} desc={views.profile?.rewards?.bestCase} byWidth />
      <Reward image={getWeaponImage(rewards?.bestItemCases?.id || 0)} value={[rewards?.bestItemCases?.subname]} desc={views.profile?.rewards?.bestDrop} byWidth />

      <Reward image={getWeaponImage(rewards?.bestItemUpgrades?.id || 0)} value={[rewards?.bestItemUpgrades?.subname]} desc="Лучший дроп апгрейда" byWidth />
      <Reward image={getWeaponImage(rewards?.bestItemContracts?.id || 0)} value={[rewards?.bestItemContracts?.subname]} desc="Лучший дроп контракта" byWidth />
      <Reward image={getCaseImage(rewards?.bestCaseBattles?.id || 0)} value={[cases[rewards?.bestCaseBattles?.id || 0]?.title]} desc="Любимый кейс сражения" byWidth />
      {rewards?.bestItemBattles && (
        <Reward image={getWeaponImage(rewards.bestItemBattles.id)} value={[rewards?.bestItemBattles?.subname]} desc="Лучший дроп сражения" byWidth />
      )}
    </div>
  )
}

export default Rewards
