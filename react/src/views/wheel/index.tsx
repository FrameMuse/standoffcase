/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

// SCSS
import "../../assets/scss/views/wheel.scss"
// IMAGES
import WheelBonusesBg from "../../assets/images/wheel-bonus-bg.png"
// STAFF
import { fetchWheelItems } from "../../app/api/actions";
import QueryWithCover from "../../app/components/other/QueryWithCover";
import WheelInventory from "./WheelInventory";
import WheelPage, { WheelPageStatus } from "./WheelPage";
import useTranslation from "../../resources/hooks/useTranslation";
import { WheelContext } from "./WheelContext";
import { Article } from "../../app/components/formatting/article";
import { useSelector } from "react-redux";
import Input from "../../app/components/UI/Input";
import Button from "../../app/components/UI/Button";
import { Link } from "react-router-dom";
import { getBonusImage } from "../../resources/utils";
import { useState } from "react";

export default () => {
  useTranslation()
  const [status, setStatus] = useState<WheelPageStatus>("waiting")
  return (
    <div className="wheel-page">
      <Header />
      <QueryWithCover action={fetchWheelItems}>
        {payload => (
          <WheelContext.Provider value={{ ...payload, state: { status, setStatus } }}>
            <WheelPage />
            <ExtraSection />
            <WheelInventory />
          </WheelContext.Provider>
        )}
      </QueryWithCover>
    </div>
  )
}

function Header() {
  const user = useSelector(state => state.user)
  return (
    <div className="wheel-page__header">
      <Article prefix="wheel-page-article" title="Колесо фортуны">
        <em>
          Крути колесо фортуны бесплатно 1 раз в 5 дней или вводи
            <br />
            секретный код для открытия
          </em>
      </Article>
      <div className="wheel-open-counter">
        <span className="wheel-open-counter__icon icon" />
        <div className="wheel-open-counter__inner">
          <span className="wheel-open-counter__value">{user.wheelCount}</span>
          <span className="wheel-open-counter__text">Доступно вращений</span>
        </div>
      </div>
      <div>
        <div className="wheel-promocode">
          <Input placeholder="Введите промокод" />
          <Button color="blue" style={{ justifyContent: "center" }}>Активировать</Button>
          <p className="wheel-promocode__text">
            Используй промокод и получи больше
            открытий
          </p>
        </div>
      </div>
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
          <DetailBonusBox id={10} />
        </div>
      </div>
    </div>
  )
}

function DetailBonusBox(props: { id: number }) {
  return (
    <div className="detail-bonus">
      <div className="detail-bonus__container">
        <div className="detail-bonus__header">
          <Button className="detail-bonus__button">Получить</Button>
          <div className="detail-bonus-terms">
            <div className="detail-bonus-terms__link">
              <span>Условия </span>
              <QuestionMark />
            </div>
            <div className="detail-bonus-terms__list">
              <li className="detail-bonus-terms__term">
                Дроп доступен
                при минимальном
                пополнении
                на 250₽
            </li>
              <li className="detail-bonus-terms__term">Мин. цена 50₽</li>
              <li className="detail-bonus-terms__term">
                Дроп можно
                использовать
                в апгрейдах
            </li>
            </div>
          </div>
        </div>
        <img src={getBonusImage(props.id)} alt="bonus" className="detail-bonus__image" />
        <div className="detail-bonus__text">+10% к пополнению</div>
      </div>
    </div>
  )
}

function QuestionMark() {
  return (
    <span className="question-mark">
      <span className="question-mark__mark">?</span>
    </span>
  )
}
