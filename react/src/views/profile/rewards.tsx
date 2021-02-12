/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { Component } from "react";
import { ProfileContext } from ".";
import Loader from "../../app/components/other/Loader";
import Translation from "../../app/controllers/Translation";
import Skeleton from "../../app/skeletons/skeleton";
// SCSS
import "../../assets/scss/views/profile/rewards.scss"
// SVG
import { ReactComponent as SVGArrow } from "../../assets/svg/arrow.svg"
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
        <ProfileContext.Consumer>
          {({ payload }) => (
            <div className="rewards__inner">
              <Reward image="/assets/images/rank.png" value={payload?.rewards?.cases} desc="Всего кейсов октрыто" />
              <Reward image="/assets/images/rank.png" value={payload?.rewards?.contracts} desc="Всего контрактов подписано" />
              <Reward image="/assets/images/rank.png" value={payload && payload?.rewards?.battles?.win + " / " + payload?.rewards?.battles?.lose} desc="Сражения (победа / поражения)" />
              <Reward image="/assets/images/rank.png" value={payload && payload?.rewards?.upgrades?.win + " / " + payload?.rewards?.upgrades?.lose} desc="Апгрейды (победа / поражения)" />
              {/* <Reward image="/assets/images/rank.png" value={payload.rewards.} desc="Провёл  на нашем сайте" /> */}
              <CaseTranslation caseId={payload?.rewards?.bestCase?.id}>
                {caseTrans => (
                  <Reward image={caseTrans.image} value={caseTrans.title} desc="Любимый кейс игрока" />
                )}
              </CaseTranslation>
              <Reward image={payload && "/assets/images/weapon/" + payload?.rewards?.bestItem?.id + ".png"} value={payload?.rewards?.bestItem?.subname} desc="Лучший дроп игрока" />
            </div>
          )}
        </ProfileContext.Consumer>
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
  image?: string
  value?: string | number
  desc: string
}

function Reward({ image, value, desc }: RewardProps) {
  return (
    <div className="rewards__reward">
      {image ? <img src={image} alt="reward" className="rewards__image" /> : <Skeleton width="5.5em" height="5em" />}
      <span className="rewards__value">{value ? value.toLocaleString() : <Skeleton />}</span>
      <p className="rewards__desc">{desc}</p>
    </div>
  )
}

function CaseTranslation({ caseId, children }: { caseId?: number, children: (value: Record<string, any>) => any }) {
  const { cases } = useTranslation()

  return children(caseId ? (cases as any)[caseId] || {} : {})
}

export default Rewards
