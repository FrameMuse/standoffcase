/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

// Images
// Staff
import Button from "../../app/components/UI/Button"
import ButtonTool from "../../app/components/UI/ButtonTool"
import { ClientAPI } from "../../app/api/client"
import { getActionT, getCasePage, openCase } from "../../app/api/actions"
import { Article } from "../../app/components/formatting/article"
import { WeaponDropProps, WeaponItemProps } from "../../resources/interfaces/weapon"
import shuffleArray from "../../resources/utils/shufle"
import { classWithModifiers, getCaseImage } from "../../resources/utils"
import { GetCasePageRequest } from "../../app/api/requests"
import Error, { ErrorObject } from "../../app/components/other/Error";
import CaseScrolling from "./CaseScrolling";
import { connect } from "react-redux";
import { User } from "../../resources/interfaces/user";
import { CaseStateFulfilled, CaseStateLimitation, CaseStateCondition } from "./CaseState";
import If from "../../app/components/UI/If";
import SelectorPoints from "../../app/components/UI/SelectorPoints";
import Loader from "../../app/components/other/Loader";
import Game from "app/components/Standoff/Game";
import { Translate } from "app/controllers/Translation";
import WebStore from "resources/stores/store"
import { TimerCountDown } from "app/components/UI/Timer"
import SoundController from "app/controllers/SoundController"
import BrowserHistory from "resources/stores/BrowserHistory"
import { QueryContext } from "app/components/other/MutuableQuery"
import { UseQueryResponse } from "react-fetching-library"
import AuthRequired from "app/components/other/AuthRequired"
import AuthPopup from "app/components/popup/common/AuthPopup"
import Popup from "app/controllers/Popup"
import { getDemo } from "app/components/other/MiniAccount"
import { addNotify } from "resources/reducers/errors-stack"
// import { Dispatch, SetStateAction } from "react"

type CasePageStatus = "waiting" | "running" | "finished"

interface CasePageProps {
  title?: string
  user: User
  demo: boolean
  setMultiplier: React.Dispatch<React.SetStateAction<number>>
}

export interface CasePageState {
  error?: ErrorObject
  loading?: boolean

  status: CasePageStatus
  openCount: number
  // indent: string | null
  multiplier: number
  drops: WeaponDropProps[]
  scrollWeapons: Array<WeaponItemProps[]>
  currentDropIndex: number
}


class CasePage extends Game.Component<CasePageProps, CasePageState> {
  state: CasePageState = {
    status: "waiting",
    openCount: 0,
    multiplier: 1,
    drops: [],
    scrollWeapons: [],
    currentDropIndex: 30
  }

  static contextType = QueryContext
  context!: UseQueryResponse<getActionT<ReturnType<typeof getCasePage>>>
  get payload() {
    return this.context.payload as GetCasePageRequest
  }

  get totalDropsPrice() {
    if (this.state.drops.length <= 0) {
      return null
    }
    return this.state.drops.reduce((result, drop) => result + drop.item.price, 0)
  }

  componentDidUpdate() {
    this.props.setMultiplier(this.state.multiplier)

    if (this.props.demo) {
      if ((this.payload.case.price <= 0) || this.payload.case.payForBonus) {
        BrowserHistory.replace("/")
      }
    }
  }

  componentWillUnmount() {
    if (this.props.demo) {
      const price = this.totalDropsPrice
      price && this.differDemoBalance(+price)
    }

    SoundController.pause("cases")
    SoundController.pause("getItem")
  }

  differDemoBalance(price: number) {
    const demo_balance = this.props.user.demo_balance + price
    WebStore.store.dispatch({
      type: "USER_INFO_UPDATE",
      payload: {
        demo_balance
      }
    })

    WebStore.store.dispatch(addNotify("demoRecieved", "success", price.toPrice()))
  }

  wait(callback?: () => void) {
    this.setState({
      status: "waiting",
      multiplier: 1,
      loading: false,
      error: undefined,
      drops: []
    }, callback)

    if (this.payload.case.price <= 0 || Boolean(this.payload.case.free_count)) {
      this.context.query()
    }

    if (this.props.demo) {
      const price = this.totalDropsPrice
      price && this.differDemoBalance(+price)
    }
  }

  async run(callback?: () => void) {
    await SoundController.play("cases", true)

    this.setState({
      status: "running",
      loading: false,
      error: undefined,
    }, callback)
  }

  finish(callback?: () => void) {
    SoundController
      .play("getItem")
      ?.then(() => {
        this.setState({
          status: "finished",
          loading: false,
          error: undefined
        }, callback)
      })
  }

  putFastMark(payload: number[]) {
    WebStore.store.dispatch({
      type: "LIVE/MARK_AS_FAST",
      payload
    })
  }

  open(fast?: boolean) {
    // If request isn't done less then a second, display loading bar
    const loadingTimeout = setTimeout(() => {
      this.setState({ loading: true, error: undefined })
    }, 1000)
    const clearLoadingTimer = () => clearTimeout(loadingTimeout)

    ClientAPI
      .query(openCase(this.payload.case.id, this.state.multiplier, fast, this.props.demo, this.payload.case.price <= 0))
      .then(({ error, payload }) => {
        if (error || !payload) {
          this.setState({ error: payload?.error })
          return clearLoadingTimer()
        }

        this.setState({
          drops: [...payload.items], // Here drops are items cuz backer is a dude
          scrollWeapons: this.getScrollItems(payload.items),
          // currentDropIndex: (scrollWeapons.length / 2) + 1,
        })

        if (fast) {
          this.finish(clearLoadingTimer)
          this.putFastMark(payload.items.map(item => item.id))
        } else {
          this.run(() => clearLoadingTimer())
        }
      })
  }

  render() {
    const { case: Case } = this.payload

    if (this.state.error) {
      return (
        <div className="case-page">
          <Error {...this.state.error} onClick={() => this.open()} />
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
        {this.state.status === "waiting" && !this.props.demo && (
          <div className="case-page__sidebar case-page__sidebar--left">
            {Case.Conditions!.length > 0 && Case.Conditions!.every(condition => condition.data.done) && (
              <CaseStateFulfilled />
            )}
            {Case.Conditions?.map(condition => !condition.data.done && (
              <CaseStateCondition {...condition.data} key={condition.id} />
            ))}
          </div>
        )}
        <div className="case-page__content">
          {this.state.status === "waiting" && this.renderPreview()}
          {this.state.status === "running" && this.renderScrolling()}
          {this.state.status === "finished" && this.renderFinal()}
        </div>
        {this.state.status === "waiting" && !this.props.demo && (
          <div className="case-page__sidebar case-page__sidebar--right">
            {Case.limit && <CaseStateLimitation {...Case.limit} value={Case.limit.value + this.state.openCount} />}
          </div>
        )}
      </div>
    )
  }

  get multiplierOptions() {
    return [1, 2, 3, 4, 5]
  }

  renderPreview() {
    const setMultiplier = (multiplier: number) => this.setState({ multiplier })

    const { user } = this.props
    const { case: Case } = this.payload
    const { loading, openCount, multiplier } = this.state

    const totalCost = Case.price * (this.state.multiplier - (Case.free_count))
    // if (Case.free_count) {
    //   totalCost = 0
    // }
    const outOfLimit = Case.limit && ((Case.limit.value + openCount) >= Case.limit.limit)

    const modifiers: string[] = []

    if (!user.authed) modifiers.push("locked")
    if (this.props.demo && user.demo_balance < totalCost) modifiers.push("locked")
    if (!this.props.demo) {
      if (outOfLimit) modifiers.push("locked")
      if (user.balance < totalCost) modifiers.push("locked")

      if (Case.time > 0 && !Case.free_count) modifiers.push("locked")
      if (Case.Conditions?.some(condition => !condition.data.done)) {
        modifiers.push("locked")
      }
    }

    const caseTrans = Translate(trans => trans.views.case)
    return (
      <div className="case-page-preview">
        <div className="case-page-preview__preview">
          <img src={getCaseImage(this.payload.case.id)} alt="case" className={classWithModifiers("case-page-preview__image", modifiers)} />
          {modifiers.includes("locked") && (
            <div className="case-page-lock">
              <span className="case-page-lock__icon icon" />
            </div>
          )}
        </div>
        <div className="case-page-preview__buttons">
          <ButtonTool disabled={loading || modifiers.includes("locked")} padding="1.25em" color="yellow" keyPress="Enter" onClick={() => this.open()}>{caseTrans.buttons?.open}</ButtonTool>
          {totalCost > 0 && (
            <Button color={this.props.demo ? "orange" : "green"} className="case-page-preview__price" style={{ width: (Case.price * this.multiplierOptions.slice(-1)[0]).toPrice().length * 2 + "ch" }}>{Case.payForBonus ? totalCost + " B" : totalCost.toPrice()}</Button>
          )}
          <ButtonTool disabled={loading || modifiers.includes("locked")} padding="1.25em" color="yellow" keyPress={["f", "а"]} onClick={() => this.open(true)}>{caseTrans.buttons?.openFast}</ButtonTool>
        </div>
        {Case.price > 0 && (
          <div className="case-page__multiple">
            <em>{caseTrans.multipleText}</em>
            <SelectorPoints
              options={this.multiplierOptions}
              onSelect={option => setMultiplier(option || 1)}
            />
          </div>
        )}
        {/* When unauthed */}
        {
          !user.authed && (
            <div className="case-page-exception">
              <Article className="case-page-exception-article" title={caseTrans.exceptions?.unauthed?.title}>
                <em>
                  {caseTrans.exceptions?.unauthed?.desc}
                </em>
              </Article>
              <AuthRequired onlyButton padding="1.5em 5.5em" />
            </div>
          )
        }
        {/* When insufficient balance */}
        {
          user.authed && !this.props.demo && user.balance < totalCost && (
            <div className="case-page-exception">
              <Article className="case-page-exception-article" title={[totalCost.toPrice(), " - " + caseTrans.exceptions?.insufficient?.title + " ", (totalCost - user.balance).toPrice()]}>
                <em>
                  {caseTrans.exceptions?.insufficient?.desc}
                </em>
              </Article>
              <Button color="green" padding="1.5em 5em" onClick={() => BrowserHistory.push("/payment", { condition: totalCost - user.balance })}>{caseTrans.exceptions?.insufficient?.button}</Button>
            </div>
          )
        }
        {
          user.authed && this.props.demo && user.demo_balance < totalCost && (
            <div className="case-page-exception">
              <Article className="case-page-exception-article" title={[totalCost.toPrice(), " - " + caseTrans.exceptions?.insufficient?.title + " ", (totalCost - user.demo_balance).toPrice()]}>
                <em>
                  {caseTrans.exceptions?.insufficient?.desc}
                </em>
              </Article>
              <Button color="orange" padding="1.5em 5em" onClick={() => getDemo()}>{caseTrans.exceptions?.insufficient?.getDemo}</Button>
            </div>
          )
        }
        {/* When out of limit */}
        {
          Boolean(Case.time && !Case.free_count) && (
            <div className="case-page-exception">
              <Article className="case-page-exception-article" title={caseTrans.exceptions?.limit?.title}>
                <em>
                  <TimerCountDown distance={Case.time} />
                </em>
              </Article>
            </div>
          )
        }
      </div >
    )
  }

  // Scrolling

  shufflePrizeItems(item: WeaponItemProps) {
    const items: WeaponItemProps[] = []

    if (this.payload.items) {
      while (items.length <= 50) {
        items.push(...shuffleArray([...this.payload.items]))
      }
      items.splice(this.state.currentDropIndex, 0, item)
    }

    return items
  }

  getScrollItems(items: WeaponDropProps[]) {
    return items.map(item => this.shufflePrizeItems(item.item))
  }

  renderScrolling() {
    return (
      <CaseScrolling onScrollingEnd={() => this.finish()} {...this.payload} {...this.state} />
    )
  }

  // Final

  sellDrop(id: number) {
    if (this.state.drops.length <= 1) {
      this.wait()
    } else {
      if (this.props.demo) {
        const drop = this.state.drops.find(drop => drop.id === id)

        if (drop) {
          this.differDemoBalance(+drop.item.price)
        }
      }
      this.setState(state => ({
        drops: state.drops.filter(drop => drop.id !== id),
      }))
    }

  }

  renderFinal() {
    const exit = () => {
      if (this.props.user.bonusCase?.enabled && this.payload.case.id === this.props.user.bonusCase?.case_id) {
        BrowserHistory.push("/")
        return
      }

      this.wait()
    }
    const sellDrop = (id: number) => {
      if (this.props.user.bonusCase?.enabled && this.payload.case.id === this.props.user.bonusCase?.case_id) {
        BrowserHistory.push("/")
        return
      }

      this.sellDrop(id)
    }
    return (
      <Game.Final
        drops={this.state.drops}
        onExit={exit}
        onSellDrop={sellDrop}
      />
    )
  }
}

export default connect(state => ({ user: state.user, ...state.modes }))(CasePage)
