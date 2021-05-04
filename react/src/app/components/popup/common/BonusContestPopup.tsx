/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

// SCSS
import "../../../../assets/scss/popups/bonus-contest.scss"
// STAFF
import { useSelector } from "react-redux";
import { MiniUserTemplate } from "../../other/MiniUser";
import Button from "../../UI/Button";
import Input from "../../UI/Input";
import { PopupDefaultLayout } from "../PopupProvider";
import AuthPopup from "./AuthPopup";

export default function BonusContestPopup() {
  const user = useSelector(state => state.user)
  if (!user.authed) {
    return <AuthPopup />
  }
  return (
    <PopupDefaultLayout nofooter>
      <div className="bonus-contest">
        <div className="bonus-contest-header">
          <div className="bonus-contest-header__title">Выиграй 1 000 рублей <br /> на баланс</div>
          <div className="bonus-contest-header__right">
            <span className="bonus-contest-header__text">До конца</span>
            <span className="bonus-contest-header__end-time">05:13:26:33</span>
          </div>
        </div>
        <div className="bonus-contest-content">
          <div className="bonus-contest-content__application bonus-contest-content__application--hidden">
            <div className="bonus-contest-content__title">Принять участие</div>
            <p className="bonus-contest-content__desc">
              Для участие в конкурсе на 1000 руб, Вам необходимо
              добавить в игре в свой ник <em>«StandoffCase.ru»</em> и указать ID,
              после чего мы проверим, действительно ли Вы добавили
              наш сайт в свой ник игры.
            </p>
            <div className="bonus-contest-content__form">
              <Input placeholder="Ваш Standoff 2 ID" />
              <Button className="bonus-contest-content__button">Участвовать</Button>
            </div>

            <div className="bonus-contest-notify">
              <div className="bonus-contest-notify__inner">
                <h2 className="bonus-contest-notify__title">Поздравляем! Вы участник!</h2>
                <p className="bonus-contest-notify__text">
                  <span className="blue-color">Ваш статус участника</span> <span className="bonus-contest-notify__status">на модерации</span>
                </p>
              </div>
            </div>
          </div>
          <section>
            <div className="bonus-contest-content__title">Информация о розыгрыше</div>
            <MiniUserTemplate user={user} status="Последний победитель" />
            <MiniUserTemplate user={user} status="Всего участвует" />
            <p className="bonus-contest-content__attention">
              Каждые 7 дней в 23:59 по МСК 7-и рандомномым
              игрокам будет зачислятся 1000 руб на баланс сайта!
            </p>
          </section>
        </div>
      </div>
    </PopupDefaultLayout>
  )
}
