/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

// Images
import { ReactComponent as SVGArrow } from "../../assets/svg/arrow.svg";
// Staff
import { PureComponent, useState } from "react"
import Button from "../../app/components/UI/Button"
import ButtonTool from "../../app/components/UI/ButtonTool"
import { ClientAPI } from "../../app/api/client"
import { openCase, postSellItem } from "../../app/api/actions"
import { Article } from "../../app/components/formatting/article"
import { Link } from "react-router-dom"
import { WeaponDropProps, WeaponItemProps } from "../../resources/interfaces/weapon"
import shuffleArray from "../../resources/utils/shufle"
import { classWithModifiers, getCaseImage, getlast } from "../../resources/utils"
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
import Game from "app/components/Standoff/Game";
import Standoff from "app/controllers/Standoff";
import { Translate } from "app/controllers/Translation";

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

  static contextType = CaseContext
  context!: React.ContextType<typeof CaseContext>

  shouldComponentUpdate(_props: any, state: CasePageState) {
    return (
      this.state.status !== state.status ||
      this.state.error !== state.error ||
      this.state.loading !== state.loading ||
      this.state.multiplier !== state.multiplier
    )
  }

  wait(callback?: () => void) {
    this.setState({
      status: "waiting",
      loading: false,
      error: undefined,
    }, callback)

    this.context.setPageArticle(true)
  }

  run(callback?: () => void) {
    this.setState({
      status: "running",
      loading: false,
      error: undefined,
    }, callback)
  }

  finish(callback?: () => void) {
    this.setState({
      status: "finished",
      loading: false,
      error: undefined,
      openCount: this.state.openCount + this.state.multiplier
    }, callback)

    this.context.setPageArticle(false)
  }

  open(fast?: boolean) {
    // If request isn't done less then a second, display loading bar
    const loadingTimeout = setTimeout(() => {
      this.setState({ loading: true, error: undefined })
    }, 1000)
    const clearLoadingTimer = () => clearTimeout(loadingTimeout)

    ClientAPI
      .query(openCase(this.props.case.id, this.state.multiplier))
      .then(({ error, payload }) => {
        if (error || !payload) {
          this.setState({ error: payload?.error || "Wrong response" })
          return clearLoadingTimer()
        }

        this.setState({
          drops: payload.items, // Here drops are items cuz backer is a dude
          scrollWeapons: this.getScrollItems(payload.items),
          currentDropIndex: this.props.items.length * 2,
        })

        if (fast) {
          this.finish(clearLoadingTimer)
        } else {
          this.run(clearLoadingTimer)
        }
      })
  }

  render() {
    const { case: Case } = this.props

    if (this.state.error) {
      return (
        <div className="case-page">
          <Error text={"Error: " + this.state.error} onClick={() => this.open()} />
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

  get multiplierOptions() {
    return [1, 2, 3, 4, 5]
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

    const caseTrans = Translate(trans => trans.views.case)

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
            <ButtonTool disabled={loading} padding="1.25em" color="yellow" keyPress="Enter" onClick={() => this.open()}>{caseTrans.buttons?.open}</ButtonTool>
            {Case.price > 0 && (
              <Button disabled style={{ justifyContent: "center", width: (Case.price * this.multiplierOptions.slice(-1)[0]).toPrice().length * 1.5 + "ch" }} padding="1.25em" color="green">{(Case.price * multiplier).toPrice()}</Button>
            )}
            <ButtonTool disabled={loading} padding="1.25em" color="yellow" keyPress={["f", "а"]} onClick={() => this.open(true)}>{caseTrans.buttons?.openFast}</ButtonTool>
          </div>
          {Boolean(Case.price) && (
            <div className="case-page__multiple">
              <em>{caseTrans.multipleText}</em>
              <SelectorPoints
                options={this.multiplierOptions}
                onSelect={option => setMultiplier(option || 1)}
              />
            </div>
          )}
        </If>
        {/* When unauthed */}
        {
          !user.authed && (
            <div className="case-page-exception">
              <Article prefix="case-page-exception-article" title={caseTrans.exceptions?.unauthed?.title}>
                <em>
                  {caseTrans.exceptions?.unauthed?.desc}
                </em>
              </Article>
              <Button color="yellow" padding="1.5em 5em">{caseTrans.exceptions?.unauthed?.button}</Button>
            </div>
          )
        }
        {/* When insufficient balance */}
        {
          user.balance < totalCost && (
            <div className="case-page-exception">
              <Article prefix="case-page-exception-article" title={[totalCost.toPrice(), " - " + caseTrans.exceptions?.insufficient?.title + " ", (totalCost - user.balance).toPrice()]}>
                <em>
                  {caseTrans.exceptions?.insufficient?.desc}
                </em>
              </Article>
              <Button color="green" padding="1.5em 5em">{caseTrans.exceptions?.insufficient?.button}</Button>
            </div>
          )
        }
        {/* When out of limit */}
        {
          outOfLimit && (
            <div className="case-page-exception">
              <Article prefix="case-page-exception-article" title={caseTrans.exceptions?.limit?.title}>
                <em>
                  {caseTrans.exceptions?.limit?.desc}
                </em>
              </Article>
            </div>
          )
        }
      </div >
    )
  }

  // Scrolling

  shufflePrizeItems(item: WeaponItemProps): WeaponItemProps[] {
    if (this.props.items) {
      return [
        ...shuffleArray(this.props.items),
        ...shuffleArray(this.props.items),
        item,
        ...shuffleArray(this.props.items)
      ]
    }

    return []
  }

  getScrollItems(items: WeaponDropProps[]) {
    return items.map(item => this.shufflePrizeItems(item.item))
  }

  renderScrolling() {
    return (
      <CaseScrolling onScrollingEnd={() => this.finish()} {...this.state} />
    )
  }

  // Final

  sellDrop(id: number) {
    Standoff
      .sell(id)
      .then(() => {
        if (this.state.drops.length <= 1) {
          this.wait()
        } else {
          this.setState(state => ({
            drops: state.drops.filter(item => item.id !== id),
          }))
        }
      })
  }

  sellAllDrops() {
    Standoff
      .sell(this.state.drops.map(drop => drop.id))
      .then(() => this.wait())
  }

  renderFinal() {
    return (
      <Game.Final
        drops={this.state.drops}
        onExit={() => this.wait()}
        onSellDrop={id => this.sellDrop(id)}
        onSellAllDrops={() => this.sellAllDrops()}
      />
    )
  }
}

export default connect(state => ({ user: state.user }))(CasePage)
