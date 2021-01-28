/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { ViewProps } from "../../resources/interfaces/router"
import { Article } from "../../app/components/formatting/article"
import ButtonTool from "../../app/components/UI/ButtonTool"
import Price from "../../app/helpers/Price"
import Table, { TableUser } from "../../app/components/formatting/table"
import SwitchContent, { SwitchContentRoute } from "../../app/components/other/SwitchContent"
import { useSelector } from "react-redux"
import { classWithModifiers } from "../../resources/utils"
import { User } from "../../resources/interfaces/user"
// SCSS
import "../../assets/scss/views/top.scss"
// SVG
import { ReactComponent as SVGBG } from "../../assets/svg/pieces.svg"

export default (props: ViewProps) => {
  const price = new Price(24531)
  const user = useSelector(state => state.user)
  return (
    <main>
      <Article title="Топ пользователей">
        Отдаёте <em>3 или более</em> предметов - получаете рандомный
        <br />
        предмет исходя из стоимости вашего контракта
      </Article>
      <div className="top">
        <SwitchContent type="custom-content" style="separate" menu="Общий топ, Топ дня">
          <SwitchContentRoute path="Общий топ">
            <div className="top__places">
              <TopPlace user={user} place="1" />
              <TopPlace user={user} place="2" />
              <TopPlace user={user} place="3" />
            </div>
            <div className="top__table">
              <Table thead="Место, Пользователь, Кейсы, Контракты, Сражения, Профит">
                <tr>
                  <td>#3</td>
                  <TableUser {...user} />
                  <td>567</td>
                  <td>953</td>
                  <td>35</td>
                  <td>{price.toString()}</td>
                </tr>
              </Table>
            </div>
          </SwitchContentRoute>
          <SwitchContentRoute path="Топ дня">
            <div className="top-daily">
              <div className="top-daily__prize">
                <h3 className="top-daily__title">Главный приз на сегодня</h3>
                <div className="top-daily__prize-number">1 000 Р</div>
                <p className="top-daily__text">
                  А также <em>500 Р</em> за 2-е и <em>250 Р</em> за 3-е место
                </p>
              </div>
              <div className="top-daily__info">
                <div className="top-article">
                  <h2 className="top-article__title">Что такое топ дня?</h2>
                  <p className="top-article__text">
                    Попадая в число первых 3-х игроков топа дня, <br />
                    вы гарантировано получаете денежные призы на сайте! <br />
                    Выдача баланса топ пользователямдня выдается <br />
                    каждый день в 23:59 по МСК!
                  </p>
                </div>
                <div className="top-article">
                  <h2 className="top-article__title">Как попасть в топ дня?</h2>
                  <p className="top-article__text">
                    Открывай кейсы. Больше профит - выше строчка топа
                  </p>
                </div>
                <ButtonTool type="magic" color="yellow">Открыть кейсы</ButtonTool>
              </div>
            </div>
            <div className="top__table">
              <Table thead="Место, Пользователь, Кейсы, Контракты, Сражения, Профит">
                <tr>
                  <td>#3</td>
                  <TableUser {...user} />
                  <td>567</td>
                  <td>953</td>
                  <td>35</td>
                  <td>{price.toString()}</td>
                </tr>
              </Table>
            </div>
          </SwitchContentRoute>
        </SwitchContent>
      </div>
    </main>
  )
}

interface TopPlaceProps {
  user: User
  place: 1 | 2 | 3 | "1" | "2" | "3" | undefined
}

function TopPlace({ user, place }: TopPlaceProps) {
  const colors = ["yellow", "silver", "bronze"]
  const placeColor = place && colors[+place - 1]
  return (
    <div className={classWithModifiers("top-place", [placeColor])}>
      <h3 className="top-place__title">{place} место</h3>
      <div className="top-place__avatar">
        <div className="top-place__bg">
          <SVGBG color="currentColor" />
        </div>
        <img src={user.photo} alt="user's avatar" className="top-place__image" />
      </div>
      <div className="top-place__user">
        <div className="top-place__name">{user.getFullName()}</div>
        <div className="top-place__price">{user.balance}</div>
      </div>
      <div className="top-place-entries">
        <div className="top-place-entries__entry">
          <div className="top-place-entries__value">11 671</div>
          <div className="top-place-entries__key">Кейсов</div>
        </div>
        <div className="top-place-entries__entry">
          <div className="top-place-entries__value">5 671</div>
          <div className="top-place-entries__key">Контрактов</div>
        </div>
        <div className="top-place-entries__entry">
          <div className="top-place-entries__value">671</div>
          <div className="top-place-entries__key">Сражений</div>
        </div>
      </div>
    </div>
  )
}
