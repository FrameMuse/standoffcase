/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

// Images
import { ReactComponent as SVGArrow } from "../../assets/svg/arrow.svg";
// Staff
import { Component, useState } from "react"
import Button from "../../app/components/UI/Button"
import ButtonTool from "../../app/components/UI/ButtonTool"
import Selector from "../../app/components/UI/Selector"
import { ClientAPI } from "../../app/api/client"
import { openCase, postSellItem } from "../../app/api/actions"
import { Article } from "../../app/components/formatting/article"
import { Link } from "react-router-dom"
import { Drop, WeaponProps } from "../../resources/interfaces/weapon"
import shuffleArray from "../../resources/utils/shufle"
import { classWithModifiers, getCaseImage } from "../../resources/utils"
import FinalDrop from "./FinalDrop"
import { GetCasePageRequest } from "../../app/api/requests"
import Loader from "../../app/components/other/Loader";
import Error from "../../app/components/other/Error";
import CaseContext from "./CaseContext";
import CaseScrolling from "./CaseScrolling";
import WebStore from "../../resources/stores/store";
import { useSelector } from "react-redux";

type CasePageStatus = "waiting" | "running" | "finished"

interface CasePageProps extends GetCasePageRequest {
  title?: string
}

export interface CasePageState {
  error?: string | number
  loading?: boolean

  status: CasePageStatus | null
  // indent: string | null
  multiplier: number
  finalDrops: Drop[]
  scrollWeapons: Array<WeaponProps[]>
  currentScrollIndex: number
  currentDropIndex: number
}

abstract class CaseTemplate extends Component<CasePageProps, CasePageState> {
  state: CasePageState = {
    status: "waiting",
    // indent: null,
    multiplier: 1,
    finalDrops: [],
    scrollWeapons: [],
    currentScrollIndex: 0,
    currentDropIndex: 30
  }

  abstract run(fast?: boolean): void
  abstract reset(): void

  abstract sellDrop(id: number): void
  abstract sellAllDrops(): void

  abstract onScrollingEnd(): void

  static contextType = CaseContext
  context!: React.ContextType<typeof CaseContext>

  shouldComponentUpdate(nextProps: CasePageProps, nextState: CasePageState) {
    return this.state.status !== nextState.status
  }

  // componentDidUpdate(props: any, state: any) {
  //   if (this.state.status === "finished" && state.status !== "finished") {
  //     // Scroll
  //     document.querySelector(".case-final-drop")?.scrollIntoView({
  //       block: "center",
  //       behavior: "smooth"
  //     })
  //   }
  // }

  render() {
    return (
      <div className="case-page">
        {this.state.loading && this.renderLoading()}
        {this.state.status === "waiting" && this.renderPreview()}
        {this.state.status === "running" && this.renderScrolling()}
        {this.state.status === "finished" && this.renderFinal()}
      </div>
    )
  }

  renderLoading() {
    if (this.state.error) {
      return <Error text={"Nope with " + this.state.error} onClick={() => this.run()} />
    }

    return <Loader />
  }

  renderPreview() {
    const setMultiplier = (multiplier: number) => this.setState({ multiplier })
    return (
      <div className="case-page-preview">
        <img src={getCaseImage(this.props.case.id)} alt="case" className="case-page-preview__image" />
        <div className="case-page-preview__buttons">
          <ButtonTool padding="1.25em" color="yellow" keyPress="Enter" onClick={() => this.run()}>Открыть [Enter]</ButtonTool>
          <Button padding="1.25em" color="green">{(this.props.case.price * this.state.multiplier).toPrice()}</Button>
          <ButtonTool padding="1.25em" color="yellow" keyPress={["f", "а"]} onClick={() => this.run(true)}>Открыть быстро [F]</ButtonTool>
        </div>
        <div className="case-page__multiple">
          <em>Сколько открываем?</em>
          <Selector onSelect={option => setMultiplier(option.children)}>
            <option>1</option>
            <option>2</option>
            <option>3</option>
            <option>4</option>
            <option>5</option>
          </Selector>
        </div>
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
            <ButtonTool padding="1.5em 3.5em" keyPress="Enter" onClick={() => this.reset()}>Попробовать еще</ButtonTool>
            <Button padding="1.5em 3.5em" color="yellow" onClick={() => this.sellAllDrops()}>Продать всё за {priceOfAll.toPrice()}</Button>
          </div>
        </div>
      </div>
    )
  }

  renderFinalDrops() {
    const { sellDrop } = this
    const finalDrops = this.state.finalDrops

    function FinalDrops() {
      const [activeDrop, setActiveDrop] = useState(0)
      const contracts = useSelector(state => state.contracts)
      const drop = finalDrops[activeDrop]
      
      function shiftActiveDrop(value: -1 | 1) {
        return setActiveDrop(activeDrop + value);
      }

      function addToContract() {
        WebStore.store.dispatch({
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
                <Button className="case-final-drop__button" onClick={() => sellDrop(drop.item.id)}>Продать за {drop.item.price.toPrice()}</Button>
                <Button className="case-final-drop__button" onClick={addToContract} disabled={contracts.includes(drop)}>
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

class CasePage extends CaseTemplate {
  initialState: CasePageState

  constructor(props: any) {
    super(props)

    this.initialState = { ...this.state }
  }

  reset() {
    this.setState(this.initialState)
    // CONTEXT
    this.context.setPageArticle(true)
    // document.querySelector(".page-article")?.scrollIntoView({
    //   block: "start",
    //   behavior: "smooth"
    // })
  }

  run(fast?: boolean) {
    this.setState({
      status: null,
      loading: true
    })

    ClientAPI
      .query(openCase(this.props.case.id, this.state.multiplier))
      .then(({ error, payload }) => {
        if (error || !payload) {
          this.setState({
            error: payload?.error || "Empty response",
            loading: false
          })

          return
        }

        this.setState({
          status: "running",
          loading: false,
          finalDrops: payload.items,
          scrollWeapons: this.getScrollItems(payload.items),
          currentDropIndex: this.props.items.length * 2,
        })

        if (fast) {
          this.onScrollingEnd()
        }
      })
  }

  setStatus(status: CasePageStatus) {
    this.setState({ status })
  }

  shufflePrizeItems(item: WeaponProps): WeaponProps[] {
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

  getScrollItems(items: Drop[]) {
    return items.map(item => this.shufflePrizeItems(item.item))
  }

  onScrollingEnd() {
    this.setStatus("finished")
    // CONTEXT
    this.context.setPageArticle(false)
  }

  sellDrop(id: number) {
    ClientAPI
      .query(postSellItem([id], "ids"))
      .then(() => {
        if (this.state.finalDrops.length === 1) {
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
}

export default CasePage
