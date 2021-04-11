/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

// IMAGES
import Fist from "../../assets/images/icons/fist.png"
import HistoryLane from "../../assets/images/icons/history-line.png"
import { ReactComponent as SVGSearch } from '../../assets/svg/search.svg'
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
import SelectorPoints from "app/components/UI/SelectorPoints"
import { PriceRange } from "app/helpers/PriceRange"
import { useState } from "react"
import Input from "app/components/UI/Input"
import FrequentQuestions from "views/support/FrequentQuestions"

export default () => {
  const [search, setSearch] = useState("")
  const [priceRange, setPriceRange] = useState<PriceRange | null>(null)

  const cases = useTranslation(trans => trans.cases)
  const views = useTranslation(trans => trans.views)

  /**
   * 
   * Filter predicate
   * + Drop all cases which aren't in price range
   */
  function casePriceRange(caseProps: BattleCase): boolean {
    if (!priceRange || caseProps.price <= 0) {
      return true
    }

    if (caseProps.price < priceRange.from) {
      return false
    }

    if (priceRange.to && (caseProps.price > priceRange.to)) {
      return false
    }

    return true
  }

  function caseNameSearch(caseProps: BattleCase): boolean {
    const caseTitle = cases[caseProps.id]["title"].toLowerCase()

    for (const letter of search.toLowerCase()) {
      if (!caseTitle.includes(letter)) {
        return false
      }
    }

    return true
  }
  return (
    <>
      <Article title="Сражения">
        Соревнуйся с игроками в открытых дуэлях! <br />
        Победитель забирает все!
      </Article>
      <QueryWithCover requireAuth action={fetchBattlesList}>
        {({ payload }) => (
          <div className="battles">
            <div className="battles__filters">
              <Input
                icon={<SVGSearch />}
                className="filters__filter"
                value={search}
                onChange={event => setSearch(event.target.value)}
                placeholder={views.home.filters.search} />
              <SelectorPoints
                nulish
                className="filters__filter"
                onSelect={setPriceRange}
                options={[
                  new PriceRange(1, 19),
                  new PriceRange(20, 49),
                  new PriceRange(50, 99),
                  new PriceRange(100)
                ]}
              />
            </div>
            <br />
            <div className="battle__header">
              <div className="battles__user-stats">
                <UserStats {...payload.userStats} />
              </div>
              <div className="battles__stats">

                <div className="battles-box">
                  <div className="battles-box__circle">
                    <img src={Fist} alt="fist" className="icon" />
                  </div>
                  <div className="battles-box__entry">
                    <div className="battles-box__value">{payload.active}</div>
                    <div className="battles-box__key">Активных</div>
                  </div>
                </div>

                <div className="battles-box">
                  <div className="battles-box__circle">
                    <img src={HistoryLane} alt="fist" className="icon" />
                  </div>
                  <div className="battles-box__entry">
                    <div className="battles-box__value">{payload.total}</div>
                    <div className="battles-box__key">Сражений всего</div>
                  </div>
                </div>

              </div>
            </div>
            <div className="battles__table">
              <BattlesTable battleCases={payload.cases.filter(casePriceRange).filter(caseNameSearch)} />
            </div>
          </div>
        )}
      </QueryWithCover>
      <FrequentQuestions defaultQuestion="battles" />
    </>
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
          <td align="center">{battleCase.price.toPrice()}</td>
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
