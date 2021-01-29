/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import ButtonTool from "../../app/components/UI/ButtonTool";
import Table, { TableUser } from "../../app/components/formatting/table";
import { useQuery } from "react-fetching-library";
import { fetchDailyTop } from "../../app/api/actions";
import useCacheQuery from "../../resources/hooks/useCacheQuery";

export function DailyTop() {
  const { error, payload } = useCacheQuery(fetchDailyTop)

  return (
    <>
      <DailyPrize />
      <div className="top__table">
        <Table thead="Место, Пользователь, Кейсы, Контракты, Апгрейды, Сражения, Профит">
          {(!error && payload) && payload.users.map((user, index) => index <= 2 ? null : (
            <tr key={"user_" + user.id}>
              <td>#{index + 1}</td>
              <TableUser {...user} />
              <td>{user.cases}</td>
              <td>{user.contracts}</td>
              <td>{user.upgrades}</td>
              <td>{user.battles}</td>
              <td>{user.profit.toPrice()}</td>
            </tr>
          ))}
        </Table>
      </div>
    </>
  );
}

function DailyPrize() {
  return (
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
  )
}
