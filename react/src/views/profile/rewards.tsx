/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

// SCSS
import "assets/scss/views/profile/rewards.scss"
// IMAGES
import BattlePNG from "assets/images/stats/battle.png"
import CasesPNG from "assets/images/stats/cases.png"
import ContractPNG from "assets/images/stats/contract.png"
import UpgradePNG from "assets/images/stats/upgrade.png"
import { ReactComponent as SVGArrow } from "../../assets/svg/arrow.svg"
// STAFF
import { Component, ForwardedRef, forwardRef, LegacyRef, useContext, useEffect, useRef, useState } from "react";
import { classWithModifiers, getCaseImage, getWeaponImage } from "resources/utils";
import { ProfileContext } from ".";
import Skeleton from "../../app/skeletons/skeleton";
import useTranslation from "../../resources/hooks/useTranslation";
import { Link } from "react-router-dom"
import useResizeEvent from "resources/hooks/useResizeEvent"

// class Rewards extends Component {
//   const ref = useRef(initialValue)
//   render() {
//     return (
//       <div className="rewards">
//         <div className="rewards__arrow rewards__arrow--left">
//           <div className="rewards__icon">
//             <SVGArrow />
//           </div>
//         </div>
//         <RewardsContainer />
//         <div className="rewards__arrow rewards__arrow--right">
//           <div className="rewards__icon">
//             <SVGArrow />
//           </div>
//         </div>
//       </div>
//     )
//   }
// }

class VersalArray extends Array {
  private currentIndex = 0

  public backward() {
    if (this.currentIndex < (this.length - 1)) return
    this.currentIndex -= 1
  }

  public forward() {
    if (this.currentIndex >= (this.length - 1)) return
    this.currentIndex += 1
  }

  public get current() {
    return this[this.currentIndex]
  }

  public get atStart() {
    return this.currentIndex <= 0
  }

  public get atEnd() {
    return this.currentIndex >= (this.length - 1)
  }
}

function Rewards() {
  const context = useContext(ProfileContext)
  const size = useResizeEvent()
  const [, update] = useState(0)
  const [position, setPosition] = useState<VersalArray>(new VersalArray())
  const [innerRef, setInnerRef] = useState<HTMLDivElement | null>(null)
  function scroll() {
    innerRef?.scrollTo({
      behavior: "smooth",
      left: position.current
    })
    update(s => s + 1)
  }
  console.log(position)
  useEffect(() => {
    if (!innerRef) return


    const CLIENT_WIDTH = innerRef.clientWidth
    const SCROLL_WIDTH = innerRef.scrollWidth
    const DIFF_WIDTH = SCROLL_WIDTH - CLIENT_WIDTH

    const points: number[] = []
    if (DIFF_WIDTH > 0) {
      points.push(0, DIFF_WIDTH)
      while (DIFF_WIDTH - CLIENT_WIDTH > 0) {
        points.push(DIFF_WIDTH - CLIENT_WIDTH)
      }
    }

    setPosition(new VersalArray(...points))
  }, [context, size, innerRef])
  return (
    <div className="rewards">
      <div className={classWithModifiers("rewards__arrow", ["left", position.atStart && "hidden"])} onClick={() => (position.backward(), scroll())}>
        <div className="rewards__icon">
          <SVGArrow />
        </div>
      </div>
      <RewardsContainerReffed ref={setInnerRef} />
      <div className={classWithModifiers("rewards__arrow", ["right", position.atEnd && "hidden"])} onClick={() => (position.forward(), scroll())}>
        <div className="rewards__icon">
          <SVGArrow />
        </div>
      </div>
    </div>
  )
}

interface RewardProps {
  link?: string
  image: string
  value: (string | number | undefined)[]
  desc?: string
  byWidth?: boolean
}

function Reward({ image, value: rawValue, desc, byWidth, link }: RewardProps) {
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
      {link && <Link className="ghost" to={link} />}
    </div>
  )
}

function RewardsContainer({ forwardedRef }: { forwardedRef: ForwardedRef<HTMLDivElement> }) {
  const views = useTranslation(trans => trans.views)
  const cases = useTranslation(trans => trans.cases)

  const { payload } = useContext(ProfileContext)

  const rewards = payload?.rewards
  const caseTrans = cases[rewards?.bestCase?.id || 0]

  return (
    <div className="rewards__inner" ref={forwardedRef}>
      <Reward link="/" image={CasesPNG} value={[rewards?.cases]} desc={views.profile?.rewards?.cases} />
      <Reward link="/contract" image={ContractPNG} value={[rewards?.contracts]} desc={views.profile?.rewards?.contracts} />
      <Reward link="/battles" image={BattlePNG} value={[rewards?.battles?.win, rewards?.battles?.lose, rewards?.battles?.draw]} desc={views.profile?.rewards?.battles} />
      <Reward link="/upgrade" image={UpgradePNG} value={[rewards?.upgrades?.win, rewards?.upgrades?.lose]} desc={views.profile?.rewards?.upgrades} />

      <Reward link={"/case/" + rewards?.bestCase?.id} image={getCaseImage(rewards?.bestCase?.id || 0)} value={[caseTrans?.title]} desc={views.profile?.rewards?.bestCase} byWidth />
      <Reward link="/" image={getWeaponImage(rewards?.bestItemCases?.id || 0)} value={[rewards?.bestItemCases?.subname]} desc={views.profile?.rewards?.bestDrop} byWidth />

      <Reward link="/contract" image={getWeaponImage(rewards?.bestItemContracts?.id || 0)} value={[rewards?.bestItemContracts?.subname]} desc="Лучший дроп контракта" byWidth />
      <Reward link="/upgrade" image={getWeaponImage(rewards?.bestItemUpgrades?.id || 0)} value={[rewards?.bestItemUpgrades?.subname]} desc="Лучший дроп апгрейда" byWidth />
      <Reward link="/battles" image={getCaseImage(rewards?.bestCaseBattles?.id || 0)} value={[cases[rewards?.bestCaseBattles?.id || 0]?.title]} desc="Любимый кейс сражения" byWidth />
      {rewards?.bestItemBattles && (
        <Reward link="/battles" image={getWeaponImage(rewards.bestItemBattles.id)} value={[rewards?.bestItemBattles?.subname]} desc="Лучший дроп сражения" byWidth />
      )}
    </div>
  )
}

const RewardsContainerReffed = forwardRef<HTMLDivElement>((_props, ref) => (
  <RewardsContainer forwardedRef={ref} />
))

export default Rewards
