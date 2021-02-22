/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

// Images
import { ReactComponent as SVGArrow } from "../../assets/svg/arrow.svg";
// Staff
import { PureComponent } from "react"
import ButtonTool from "../../app/components/UI/ButtonTool"
import Selector, { OnSelectOption } from "../../app/components/UI/Selector"
import Price from "../../app/helpers/Price"
import { ClientAPI } from "../../app/api/client"
import { openCase, postSellItem } from "../../app/api/actions"
import { Article } from "../../app/components/formatting/article"
import { Link } from "react-router-dom"
import { Drop, WeaponProps } from "../../resources/interfaces/weapon"
import shuffleArray from "../../resources/utils/shufle"
import { classWithModifiers, getCaseImage } from "../../resources/utils"
import CaseScrolling from "./CaseScrolling"
import FinalDrop from "./FinalDrop"
import { GetCasePageRequest } from "../../app/api/requests"
import Loader from "../../app/components/other/Loader";
import Error from "../../app/components/other/Error";

type CasePageStatus = "waiting" | "running" | "finished"

interface CasePagePoprs extends GetCasePageRequest {
  title?: string
}

export interface CasePageState {
  error?: number
  status: CasePageStatus
  indent: string | null
  multiplier: number
  prizeDrops: Drop[]
  scrollWeapons: Array<WeaponProps[]>
  currentScrollIndex: number
  currentDropIndex: number
}

class CasePage extends PureComponent<CasePagePoprs, CasePageState> {

  initialState: CasePageState = {
    status: "waiting",
    indent: null,
    multiplier: 1,
    prizeDrops: [],
    scrollWeapons: [],
    currentScrollIndex: 0,
    currentDropIndex: 30
  }

  constructor(props: any) {
    super(props)

    this.state = {
      ...this.state,
      ...this.initialState
    }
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

  setOpenAmount(option: OnSelectOption) {
    this.setState({ multiplier: Number(option.children) })
  }

  setStatus(status: CasePageStatus) {
    this.setState({ status })
  }

  reset() {
    this.setState(this.initialState)
    // document.querySelector(".page-article")?.scrollIntoView({
    //   block: "start",
    //   behavior: "smooth"
    // })
  }

  run(fast?: boolean) {
    this.setStatus(fast ? "finished" : "running")

    ClientAPI
      .query(openCase(this.props.case.id, this.state.multiplier))
      .then(response => {
        if (response.error) {
          this.setState({
            // @ts-ignore
            error: response?.payload?.error
          })

          return
        }
        if (response?.payload?.items && this.props.items) {
          this.setState({
            currentDropIndex: this.props.items.length * 2,
            prizeDrops: response.payload.items,
            scrollWeapons: this.getScrollItems(response.payload.items)
          })
        }
      })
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
  }

  sellItem(id: number) {
    ClientAPI
      .query(postSellItem([id], "ids"))
      .then(() => {
        if (this.state.prizeDrops.length === 1) {
          this.reset()
        } else {
          this.setState(state => ({
            prizeDrops: state.prizeDrops.filter(item => item.id !== id),
            currentScrollIndex: (state.prizeDrops.length - 1) === state.currentScrollIndex ? state.currentScrollIndex - 1 : state.currentScrollIndex
          }))
        }
      })
  }

  sellAllItems() {
    ClientAPI
      .query(postSellItem(this.state.prizeDrops.map(drop => drop.id), "ids"))
      .then(() => this.reset())
  }

  render() {
    return (
      <div className="case-page">
        {this.state.status === "waiting" && this.renderPreview()}
        {this.state.status === "running" && this.renderScrolling()}
        {this.state.status === "finished" && this.renderFinal()}
      </div>
    )
  }

  renderPreview() {
    return (
      <div className="case-page-preview">
        <img src={getCaseImage(this.props.case.id)} alt="case" className="case-page-preview__image" />
        <div className="case-page-preview__buttons">
          <ButtonTool padding="1.25em" color="yellow" keyPress="Enter" onClick={() => this.run()}>Открыть [Enter]</ButtonTool>
          <ButtonTool padding="1.25em" color="green">{(this.props.case.price * this.state.multiplier).toPrice()}</ButtonTool>
          <ButtonTool padding="1.25em" color="yellow" keyPress="f" onClick={() => this.run(true)}>Открыть быстро [F]</ButtonTool>
        </div>
        <div className="case-page__multiple">
          <em>Сколько открываем?</em>
          <Selector onSelect={option => this.setOpenAmount(option)}>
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

  renderLoading() {
    if (this.state.error) {
      return <Error code={this.state.error} onClick={() => this.run()} />
    }

    if (this.state.scrollWeapons.length === 0) {
      return <Loader />
    }
  }

  renderScrolling() {
    return this.renderLoading() || <CaseScrolling onScrollingEnd={() => this.onScrollingEnd()} {...this.state} />
  }

  renderFinal() {
    const { prizeDrops: prizeItems } = this.state
    const priceOfAll = new Price(prizeItems.reduce((result, item) => result + item.item.price, 0))

    return this.renderLoading() || (
      <div className="case-final">
        <Article title="Ваш дроп" type="center">Вы выиграли следующие скины</Article>
        {this.renderPrizeItems()}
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
            <ButtonTool padding="1.5em 3.5em" onClick={() => this.reset()}>Попробовать еще</ButtonTool>
            <ButtonTool padding="1.5em 3.5em" color="yellow" onClick={() => this.sellAllItems()}>Продать всё за {priceOfAll.toString()}</ButtonTool>
          </div>
        </div>
      </div>
    )
  }

  renderPrizeItems() {
    const { prizeDrops: prizeItems, currentScrollIndex: scrollCurrnetIndex } = this.state
    const item = prizeItems[scrollCurrnetIndex]
    const drop = item.item
    const price = new Price(drop.price)
    const shiftIndex = (shift: -1 | 1) => this.setState({ currentScrollIndex: scrollCurrnetIndex + shift })
    return (
      <div className={classWithModifiers("case-final-drop", [drop.class_name?.toLowerCase()])}>
        <div className="case-final-drop__container">

          <div className="case-final-drop__inner">
            <div className="case-final-drop__scroll" style={{ "--drop-scroll-index": this.state.currentScrollIndex } as any}>

              {prizeItems.map((item, index) => (
                <FinalDrop weapon={item.item} hidden={scrollCurrnetIndex !== index} key={"prize_drop" + item.id + index} />
              ))}

            </div>
            <div className="case-final-drop__buttons">
              <ButtonTool className="case-final-drop__button" onClick={() => this.sellItem(item.id)}>Продать за {price.toString()}</ButtonTool>
              <ButtonTool className="case-final-drop__button">В контракт</ButtonTool>
            </div>
          </div>

          {scrollCurrnetIndex > 0 && (
            <div className="case-final-arrow case-final-arrow--left" onClick={() => shiftIndex(-1)}>
              <div className="case-final-arrow__icon">
                <SVGArrow />
              </div>
            </div>
          )}
          {scrollCurrnetIndex < (this.state.prizeDrops.length - 1) && (
            <div className="case-final-arrow case-final-arrow--right" onClick={() => shiftIndex(1)}>
              <div className="case-final-arrow__icon">
                <SVGArrow />
              </div>
            </div>
          )}
        </div>
      </div>
    )
  }
}

export default CasePage
