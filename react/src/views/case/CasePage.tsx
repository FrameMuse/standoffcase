/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

// Images
import { ReactComponent as SVGArrow } from "../../assets/svg/arrow.svg";
// Staff
import { Component, PureComponent, useState } from "react"
import Button from "../../app/components/UI/Button"
import ButtonTool from "../../app/components/UI/ButtonTool"
import { ClientAPI } from "../../app/api/client"
import { openCase, postSellItem } from "../../app/api/actions"
import { Article } from "../../app/components/formatting/article"
import { Link } from "react-router-dom"
import { WeaponDropProps, WeaponItemProps } from "../../resources/interfaces/weapon"
import shuffleArray from "../../resources/utils/shufle"
import { classWithModifiers, getCaseImage } from "../../resources/utils"
import FinalDrop from "./FinalDrop"
import { GetCasePageRequest } from "../../app/api/requests"
import Error from "../../app/components/other/Error";
import CaseContext from "./CaseContext";
import CaseScrolling from "./CaseScrolling";
import { connect, useDispatch, useSelector } from "react-redux";
import { User } from "../../resources/interfaces/user";
import { CaseStateFulfilled, CaseStateLimitation, CaseStateCondition } from "./CaseState";
import If from "../../app/components/UI/If";
import SelectorPoints from "../../app/components/UI/SelectorPoints";
import BrowserHistory from "../../resources/stores/BrowserHistory";
import Loader from "../../app/components/other/Loader";

type CasePageStatus = "waiting" | "running" | "finished"

interface CasePageProps extends GetCasePageRequest {
  title?: string
  user: User
}

export interface CasePageState {
  error?: string | number
  loading?: boolean

  status: CasePageStatus
  openCount: number
  // indent: string | null
  multiplier: number
  finalDrops: WeaponDropProps[]
  scrollWeapons: Array<WeaponItemProps[]>
  currentScrollIndex: number
  currentDropIndex: number
}

export abstract class CaseModel extends PureComponent<CasePageProps, CasePageState> {
  abstract run(fast?: boolean): void
  abstract reset(): void

  abstract sellDrop(id: number): void
  abstract sellAllDrops(): void

  abstract onScrollingEnd(): void

  static contextType = CaseContext
  context!: React.ContextType<typeof CaseContext>

  abstract resetState: Partial<CasePageState>

  setStatus(status: CasePageStatus) {
    this.setState({ status })
  }
}

class CasePage extends CaseModel {

  state: CasePageState = {
    status: "waiting",
    openCount: 0,
    multiplier: 1,
    finalDrops: [],
    scrollWeapons: [],
    currentScrollIndex: 0,
    currentDropIndex: 30
  }

  resetState: Partial<CasePageState> = {
    status: "waiting",
    finalDrops: [],
    scrollWeapons: [],
    currentScrollIndex: 0,
    currentDropIndex: 30,

    loading: false,
    error: undefined
  }

  reset() {
    this.setState(this.resetState as CasePageState)
    // CONTEXT
    this.context.setPageArticle(true)
  }

  run(fast?: boolean) {
    // If request isn't done less then a second, display loading bar
    const loadingTimeout = setTimeout(() => {
      this.setState({ loading: true, error: undefined })
    }, 1000)

    ClientAPI
      .query(openCase(this.props.case.id, this.state.multiplier))
      .then(({ error, payload }) => {
        clearTimeout(loadingTimeout)
        // Catch error
        if (error || !payload) {
          this.setState({ error: payload?.error || "Empty response", })

          return
        }

        if (fast) {
          // Skip scrolling
          this.onScrollingEnd({
            finalDrops: payload.items,
            scrollWeapons: this.getScrollItems(payload.items),
            currentDropIndex: this.props.items.length * 2,
          })
        } else {
          // Normally render scrolling
          this.setState({
            status: "running",
            loading: false,
            error: undefined,
            finalDrops: payload.items,
            scrollWeapons: this.getScrollItems(payload.items),
            currentDropIndex: this.props.items.length * 2,
          })
        }
      })
  }

  shufflePrizeItems(item: WeaponItemProps): WeaponItemProps[] {
    if (this.props.items) {
      return [
        ...shuffleArray(this.props.items),
        ...shuffleArray(this.props.items),
        item,
        ...shuffleArray(this.props.items)
      ]
    } else {
      return []
    }
  }

  getScrollItems(items: WeaponDropProps[]) {
    return items.map(item => this.shufflePrizeItems(item.item))
  }

  onScrollingEnd(extra?: {}, callback?: () => void) {
    this.setState({
      status: "finished",
      loading: false,
      error: undefined,
      openCount: this.state.openCount + this.state.multiplier,
      ...extra
    }, callback)
    // CONTEXT
    this.context.setPageArticle(false)
  }

  sellDrop(id: number) {
    ClientAPI
      .query(postSellItem([id], "ids"))
      .then(() => {
        if (this.state.finalDrops.length <= 1) {
          this.reset()
        } else {
          this.setState(state => ({
            finalDrops: state.finalDrops.filter(item => item.id !== id),
            currentScrollIndex: (state.finalDrops.length - 1) === state.currentScrollIndex ? state.currentScrollIndex - 1 : state.currentScrollIndex
          }))
        }
      })
  }

  sellAllDrops() {
    ClientAPI
      .query(postSellItem(this.state.finalDrops.map(drop => drop.id), "ids"))
      .then(() => this.reset())
  }

  render() {
    const { case: Case } = this.props

    if (this.state.error) {
      return (
        <div className="case-page">
          <Error text={"Error: " + this.state.error} onClick={() => this.run()} />
        </div>
      )
    }

    if (this.state.loading) {
      return (
        <div className="case-page">
          <Loader />
        </div>
      )
    }

    return (
      <div className="case-page">
        {this.state.status === "waiting" && (
          <div className="case-page__sidebar case-page__sidebar--left">
            {/* {Case.conditions?.reduce<boolean>((result, condition) => result && Boolean(condition.data.done), true) && (
              <CaseStateFulfilled />
            )} */}
            {Case.conditions?.map(condition => {

              if (Boolean(condition.data.done)) {
                return (
                  <CaseStateFulfilled />
                )
              }

              return (
                <CaseStateCondition {...condition.data} key={condition.id} />
              )
            })}
          </div>
        )}
        <div className="case-page__content">
          {this.state.status === "waiting" && this.renderPreview()}
          {this.state.status === "running" && this.renderScrolling()}
          {this.state.status === "finished" && this.renderFinal()}
        </div>
        {this.state.status === "waiting" && (
          <div className="case-page__sidebar case-page__sidebar--right">
            {Case.limit && <CaseStateLimitation {...Case.limit} value={Case.limit.value + this.state.openCount} />}
          </div>
        )}
      </div>
    )
  }

  renderPreview() {
    const setMultiplier = (multiplier: number) => this.setState({ multiplier })

    const { user, case: Case } = this.props
    const { loading, openCount, multiplier } = this.state

    const totalCost = Case.price * this.state.multiplier
    const outOfLimit = Case.limit && ((Case.limit.value + openCount) >= Case.limit.limit)

    const modifiers: string[] = []
    if (!user.authed || user.balance < totalCost || outOfLimit) {
      modifiers.push("locked")
    }

    return (
      <div className="case-page-preview">
        <div className="case-page-preview__preview">
          <img src={getCaseImage(this.props.case.id)} alt="case" className={classWithModifiers("case-page-preview__image", modifiers)} />
          {modifiers.includes("locked") && (
            <div className="case-page-lock">
              <span className="case-page-lock__icon icon" />
            </div>
          )}
        </div>
        <If state={!modifiers.includes("locked")}>
          <div className="case-page-preview__buttons">
            <ButtonTool disabled={loading} padding="1.25em" color="yellow" keyPress="Enter" onClick={() => this.run()}>Открыть [Enter]</ButtonTool>
            {Case.price > 0 && (
              <Button disabled padding="1.25em" color="green">{(Case.price * multiplier).toPrice()}</Button>
            )}
            <ButtonTool disabled={loading} padding="1.25em" color="yellow" keyPress={["f", "а"]} onClick={() => this.run(true)}>Открыть быстро [F]</ButtonTool>
          </div>
          {!Case.limit && (
            <div className="case-page__multiple">
              <em>Сколько открываем?</em>
              <SelectorPoints
                options={[1, 2, 3, 4, 5]}
                onSelect={option => setMultiplier(option || 1)}
              />
            </div>
          )}
        </If>
        {/* When unauthed */}
        {!user.authed && (
          <div className="case-page-exception">
            <Article prefix="case-page-exception-article" title="Авторизуйтесь">
              <em>
                Открывать кейсы могут только
                авторизованные пользователи!
              </em>
            </Article>
            <Button color="yellow" padding="1.5em 5em">Авторизоваться</Button>
          </div>
        )}
        {/* When insufficient balance */}
        {user.balance < totalCost && (
          <div className="case-page-exception">
            <Article prefix="case-page-exception-article" title={[totalCost.toPrice(), " - не хватает ", (totalCost - user.balance).toPrice()]}>
              <em>
                У вас недостаточно средств для
                получения предметов!
              </em>
            </Article>
            <Button color="green" padding="1.5em 5em">Пополнить баланс</Button>
          </div>
        )}
        {/* When out of limit */}
        {outOfLimit && (
          <div className="case-page-exception">
            <Article prefix="case-page-exception-article" title="Лимит">
              <em>
                Подождите 60 секунд
              </em>
            </Article>
          </div>
        )}
      </div>
    )
  }

  renderScrolling() {
    return <CaseScrolling onScrollingEnd={() => this.onScrollingEnd()} {...this.state} />
  }

  renderFinal() {
    const finalDrops = this.state.finalDrops
    const priceOfAll = finalDrops.reduce((result, drop) => result + drop.item.price, 0)

    return (
      <div className="case-final">
        <Article title="Ваш дроп" type="center">Вы выиграли следующие скины</Article>
        {this.renderFinalDrops()}
        <div className="case-final__bottom">
          <div className="case-final-info">
            <div className="case-final-info__circle">
              <div className="case-final-info__icon">!</div>
            </div>
            <div className="case-final-info__text">
              Все выигранные предметы можно вывести <br />
              в вашем <Link to="/profile">в профиле</Link>
            </div>
          </div>
          <div className="case-final-info__buttons">
            <ButtonTool padding="1.5em 3.5em" keyPress={["а", "f", "Enter"]} onClick={() => this.reset()}>Попробовать еще</ButtonTool>
            {finalDrops.length > 1 && (
              <Button padding="1.5em 3.5em" color="yellow" onClick={() => this.sellAllDrops()}>Продать всё за {priceOfAll.toPrice()}</Button>
            )}
          </div>
        </div>
      </div>
    )
  }

  renderFinalDrops() {
    const finalDrops = this.state.finalDrops
    const sellDrop = (id: number) => this.sellDrop(id)

    function FinalDrops() {
      const dispatch = useDispatch()
      const [activeDrop, setActiveDrop] = useState(0)
      const contracts = useSelector(state => state.contracts)
      const drop = finalDrops[activeDrop]

      function shiftActiveDrop(value: -1 | 1) {
        return setActiveDrop(activeDrop + value);
      }

      function addToContract() {
        dispatch({
          type: "CONTRACT/ADD",
          payload: [drop]
        });
      }

      return (
        <div className={classWithModifiers("case-final-drop", [drop.item.class_name?.toLowerCase()])}>
          <div className="case-final-drop__container">

            <div className="case-final-drop__inner">
              <div className="case-final-drop__scroll" style={{ "--drop-scroll-index": activeDrop } as any}>

                {finalDrops.map((item, index) => (
                  <FinalDrop weapon={item.item} hidden={activeDrop !== index} key={"prize_drop" + item.id} />
                ))}

              </div>
              <div className="case-final-drop__buttons">
                <Button className="case-final-drop__button" onClick={() => sellDrop(drop.id)}>Продать за {drop.item.price.toPrice()}</Button>
                <Button className="case-final-drop__button" onClick={contracts.includes(drop) ? (() => BrowserHistory.push("/contract")) : addToContract}>
                  {contracts.includes(drop) ? "Уже в контракте" : "В контракт"}
                </Button>
              </div>
            </div>

            {activeDrop > 0 && (
              <div className="case-final-arrow case-final-arrow--left" onClick={() => shiftActiveDrop(-1)}>
                <div className="case-final-arrow__icon">
                  <SVGArrow />
                </div>
              </div>
            )}
            {activeDrop < (finalDrops.length - 1) && (
              <div className="case-final-arrow case-final-arrow--right" onClick={() => shiftActiveDrop(1)}>
                <div className="case-final-arrow__icon">
                  <SVGArrow />
                </div>
              </div>
            )}
          </div>
        </div>
      )
    }

    return <FinalDrops />
  }
}

export default connect(state => ({ user: state.user }))(CasePage)
