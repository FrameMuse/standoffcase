/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

// IMAGES
import Fist from "../../assets/images/icons/fist.png"
import HistoryLane from "../../assets/images/icons/history-line.png"
// STAFF
import { useHistory } from "react-router-dom"
import { fetchBattleCreate, fetchBattleJoin, fetchBattlesList } from "../../app/api/actions"
import { ClientAPI } from "../../app/api/client"
import { Article } from "../../app/components/formatting/article"
import Table from "../../app/components/formatting/table"
import QueryWithCover from "../../app/components/other/QueryWithCover"
import UserStats from "../../app/components/other/UserStats"
import Button from "../../app/components/UI/Button"
import useTranslation from "../../resources/hooks/useTranslation"
import { getCaseImage } from "../../resources/utils"

export default () => {
  return (
    <main>
      <Article title="Сражения">
        Соревнуйся с игроками в открытых дуэлях! <br />
        Победитель забирает все!
      </Article>
      <QueryWithCover requireAuth action={fetchBattlesList}>
        {({ payload }) => (
          <div className="battles">
            <div className="battle__header">
              <div className="battles__user-stats">
                <UserStats {...payload.userStats} />
              </div>
              <div className="battles__stats">

                <div className="battles-stat">
                  <div className="battles-stat__circle">
                    <img src={Fist} alt="fist" className="icon" />
                  </div>
                  <div className="battles-stat__entry">
                    <div className="battles-stat__value">{payload.active}</div>
                    <div className="battles-stat__key">Активных</div>
                  </div>
                </div>

                <div className="battles-stat">
                  <div className="battles-stat__circle">
                    <img src={HistoryLane} alt="fist" className="icon" />
                  </div>
                  <div className="battles-stat__entry">
                    <div className="battles-stat__value">{payload.total}</div>
                    <div className="battles-stat__key">Сражений всего</div>
                  </div>
                </div>

              </div>
            </div>
            <div className="battles__table">
              <BattlesTable battleCases={payload.cases} />
            </div>
          </div>
        )}
      </QueryWithCover>
    </main>
  )
}

export interface BattleCase {
  id: number
  price: number
  battles_count: number
}

export function useBattleConnection() {
  const history = useHistory()

  function CreateBattle(caseId: number) {
    ClientAPI
      .query(fetchBattleCreate(caseId))
      .then(({ error, payload }) => {
        if (error) {
          return
        }
        // alert("Created!")
        history.push("/battles/playing", payload)
      })
  }

  function JoinBattle(id: number) {
    ClientAPI
      .query(fetchBattleJoin(id))
      .then(({ error, payload }) => {
        if (error) {
          alert("Jdi v prdel")
          return
        } else {
          // alert("Joined!")
        }
        history.push("/battles/playing", payload)
      })
  }

  return {
    CreateBattle,
    JoinBattle
  }
}

function BattlesTable({ battleCases }: { battleCases: BattleCase[] }) {
  const { CreateBattle, JoinBattle } = useBattleConnection()
  const translation = useTranslation()
  const cases = translation.cases as any

  return (
    <Table thead="Кейс, Активные комнаты, Стоимость, Действие">
      {battleCases.map(battleCase => (
        <tr key={"battle_" + battleCase.id}>
          <td>
            <div className="battles-case" style={{ marginRight: "5em" }}>
              <img src={getCaseImage(battleCase.id)} alt="" className="battles-case__image" />
              <div className="battles-case__title">{cases[battleCase.id].title}</div>
            </div>
          </td>
          <td align="center">
            <span style={{ width: "15em" }}>{battleCase.battles_count}</span>
          </td>
          <td align="center">{battleCase.price}</td>
          <td>
            <div className="battles__buttons">
              <Button color="green" onClick={() => JoinBattle(battleCase.id)}>Войти</Button>
              <button className="button" onClick={() => CreateBattle(battleCase.id)}>
                <span className="button__text">Создать</span>
                <div className="add-icon" style={{ marginLeft: "1rem" }}>
                  <span className="add-icon__text">+</span>
                </div>
              </button>
            </div>
          </td>
        </tr>
      ))}
    </Table>
  )
}
