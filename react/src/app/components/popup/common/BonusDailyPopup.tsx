/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { fetchDailyBonus, fetchDailyBonusRecieve } from "app/api/actions";
import { ClientAPI } from "app/api/client";
import { LevelProgress } from "app/components/other/BonusLevel";
import Error from "app/components/other/Error";
import MutuableQuery from "app/components/other/MutuableQuery";
import Button from "app/components/UI/Button";
import { TimerCountDown } from "app/components/UI/Timer";
import Skeleton from "app/skeletons/skeleton";
import "assets/scss/popups/bonus-daily.scss"
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import useMutableQuery from "resources/hooks/useCacheQuery";
import useTranslation from "resources/hooks/useTranslation";
import { classWithModifiers } from "resources/utils";
import { PopupArticle, PopupDefaultLayout } from "../PopupProvider";
import AuthPopup from "./AuthPopup";

export default function BonusDailyPopup() {
  const { error, payload, query } = useMutableQuery(fetchDailyBonus)
  const user = useSelector(state => state.user)
  if (!user.authed) {
    return <AuthPopup />
  }
  if (error) {
    return <Error {...payload?.error} />
  }
  return (
    <PopupDefaultLayout title="Ежедневный бонус" rowGap="3.5em" width="62em">
      <section className="bonus-daily__split">
        <div className="bonus-daily__container">
          <PopupArticle heading="h3" title="Уровень бонуса">
            Открывайте кейсы или апгрейдите
            для получения очков
          </PopupArticle>
          <BonusLevel />
        </div>
        <div className="bonus-daily__container">
          <PopupArticle heading="h3" title="Ваш бонус">
            Увеличьте уровень для увелечения
            бонуса
          </PopupArticle>
          <BonusOfYours {...payload?.bonus} update={query} />
        </div>
      </section>
      <section>
        <PopupArticle heading="h3" title="Умножай бонус">
          Получай ежедневно бонусы в течении 10 дней и на 11 <br />
          получи бонус в пятикратном размере
        </PopupArticle>
        <BonusProgress progress={payload?.bonus.progress || 0} />
      </section>
    </PopupDefaultLayout>
  )
}

function BonusLevel() {
  const user = useSelector(state => state.user)
  const level = new LevelProgress(user.lvl, user.exp)
  // user.standoff_photo
  return (
    <div className="bonus-daily-level">
      <div className="bonus-daily-level-shape">
        <span className="bonus-daily-level-shape__number">{level.value}</span>
      </div>

      <div className="progress-bar">
        <div className="progress-bar__line" style={{ "--progress": level.progress * 100 }} />

        <div className="progress-bar__info">
          <span className="progress-bar__text">Очки</span>
          <span className="progress-bar__text">{level.exp} / {level.nextExp} XP</span>
        </div>
      </div>
    </div>
  )
}

function getSvgTextAsBackground(text: string, color = "#1c2229") {
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='1.75em' height='1em' viewBox='0 0 24 24'><text style='transform: rotate(-25deg); font-weight: 800;' x='-16' y='20' fill='${color}'>${text}</text></svg>`
  const bg = `data:image/svg+xml,${encodeURIComponent(svg)}`
  return bg
}

function BonusOfYours(props: { value?: number; timer?: number, update: Function }) {
  const [timer, setTimer] = useState(props.timer)
  const { langCode } = useTranslation()
  const background = getSvgTextAsBackground(langCode === "ru" ? "бонус" : "bonus")
  function recieveBonus() {
    ClientAPI
      .query(fetchDailyBonusRecieve)
      .then(() => props.update())
  }
  function endTimer() {
    setTimer(0)
  }
  const TIMER_NULL = (timer ?? true) || false
  const TIMER_EXISTS = timer! > 0
  return (
    <div className="bonus-of-yours">
      <div className="bonus-of-yours-canvas" style={{ backgroundImage: `url("${background}")` }}>
        <span className="bonus-of-yours-canvas__price">
          {Boolean(props.value) ? props.value?.toPrice() : <Skeleton />}
        </span>
      </div>
      {TIMER_NULL && <Skeleton />}
      {TIMER_EXISTS && (
        <Button disabled>
          <em>
            Следующий бонус через
            <span style={{ width: "8ch", display: "inline-block" }}> <TimerCountDown simple distance={props.timer!} onEnd={endTimer} /></span>
          </em>
        </Button>
      )}
      {!TIMER_EXISTS && (
        <Button color="yellow" onClick={recieveBonus}>Получить бонус</Button>
      )}
    </div>
  )
}

function BonusProgress(props: { progress: number }) {
  const entries = [1, 2, 3, 4, 5, 6, 7]
  return (
    <div className="bonus-progress">
      <div className="bonus-progress-lane">
        <div className="bonus-progress-lane__entries">
          {entries.map((entry, index) => (
            <div className="bonus-progress-lane-entry" key={"entry_" + index}>
              <span className={classWithModifiers("bonus-progress-lane-entry__text", [props.progress >= entry && "active"])}>{entry}</span>
            </div>
          ))}
          <div className="bonus-progress-lane-entry">
            <div className="bonus-progress-lane-entry__cover" />
            <span className={classWithModifiers("bonus-progress-lane-entry__text", ["extra"])}>5x</span>
          </div>
        </div>
        <div className="bonus-progress-lane__progress" style={{ "--progress": props.progress }} />
      </div>
      <p className="bonus-progress__text">
        Когда шкала дойдёт до конца, вы получите бонус х5
      </p>
    </div>
  )
}
