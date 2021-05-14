/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

// SCSS
import "../../assets/scss/views/wheel.scss"
// IMAGES
import WheelBonusesBg from "../../assets/images/wheel-bonus-bg.png"
// STAFF
import { fetchWheelItems, fetchWheelPromocode } from "../../app/api/actions";
import MutuableQuery from "../../app/components/other/MutuableQuery";
import WheelInventory from "./WheelInventory";
import WheelPage, { WheelPageStatus } from "./WheelPage";
import useTranslation from "../../resources/hooks/useTranslation";
import { WheelContext } from "./WheelContext";
import { Article } from "../../app/components/formatting/article";
import { useSelector } from "react-redux";
import Input from "../../app/components/UI/Input";
import Button from "../../app/components/UI/Button";
import { Link } from "react-router-dom";
import { useState } from "react";
import DetailBonusBox from "./DetailBonusBox";
import useRestrictedArea from "resources/hooks/useRestrictedArea";
import BrowserHistory from "resources/stores/BrowserHistory";
import { ClientAPI } from "app/api/client";
import useAddNotify from "resources/hooks/useAddNotify";

export interface WheelRequest {
  list: number[]
  wheel: number[]
  time: number
}

export default () => {
  useTranslation()

  const [status, setStatus] = useState<WheelPageStatus>("waiting")
  return (
    <div className="wheel-page">
      <Header />
      <MutuableQuery requireAuth action={fetchWheelItems}>
        {payload => (
          <WheelContext.Provider value={{ ...payload, state: { status, setStatus } }}>
            <WheelPage />
            <ExtraSection />
            <WheelInventory />
          </WheelContext.Provider>
        )}
      </MutuableQuery>
    </div>
  )
}

function Header() {
  const user = useSelector(state => state.user)
  return (
    <div className="wheel-page__header">
      <Article className="wheel-page-article" title="Барабан бонусов">
        <em>
          Крути барабан бонусов бесплатно 1 раз в 5 дней или вводи
          <br />
          секретный код для открытия, каждое новое открытие
генерирует 6 случайных бонусов!
        </em>
      </Article>
      <div className="wheel-open-counter">
        <span className="wheel-open-counter__icon icon" />
        <div className="wheel-open-counter__inner">
          <span className="wheel-open-counter__value">{user.wheelCount || 0}</span>
          <span className="wheel-open-counter__text">Доступно вращений</span>
        </div>
      </div>
      <div>
        <WheelPromocode />
      </div>
    </div>
  )
}

function WheelPromocode() {
  const [code, setCode] = useState<string | null>(null)
  const addNotify = useAddNotify()
  function getMore() {
    if (!code) return

    ClientAPI
      .query(fetchWheelPromocode(code))
      .then(({ error }) => {
        if (error) return
        addNotify("promocodeAcivate", "success")
      })
  }
  return (
    <div className="wheel-promocode">
      <Input placeholder="Введите промокод" onChange={event => setCode(event.currentTarget.value)} />
      <Button color="blue" onClick={getMore}>Активировать</Button>
      <p className="wheel-promocode__text">
        Используй промокод и получи больше
        открытий
      </p>
    </div>
  )
}

function ExtraSection() {
  return (
    <div className="wheel-bonuses-section">
      <div className="wheel-your-bonuses">
        <div className="wheel-your-bonuses__counter">
          <img src={WheelBonusesBg} alt="bonus bg" className="wheel-your-bonuses__image" />
          <div className="wheel-your-bonuses__bonuses">222</div>
        </div>
        <div className="wheel-your-bonuses__content">
          <div className="wheel-your-bonuses__title">Ваши бонусы</div>
          <p className="wheel-your-bonuses__text">
            У вас есть неиспользованные бонусы или дропы
            из бесплатного кейса, полученного из колеса бонусов.
            При следующей прокрутке колеса предыдущие бонусы
            сгорают, используйте их своевременно
          </p>
          <Link className="button button--blue" to="/profile/bonuses">
            <span className="button__text">Мои бонусы</span>
          </Link>
        </div>
      </div>
      <div className="wheel-last-bonus">
        <div className="wheel-last-bonus__title">Последний бонус</div>
        <div className="wheel-last-bonus__bonus">
          <DetailBonusBox id={10} onClick={() => BrowserHistory.push("/profile/bonuses")} />
        </div>
      </div>
    </div>
  )
}

export function QuestionMark() {
  return (
    <span className="question-mark">
      <span className="question-mark__mark">?</span>
    </span>
  )
}
