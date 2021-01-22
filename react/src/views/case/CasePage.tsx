/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { PureComponent, useEffect, useState } from "react"
import Button from "../../app/components/UI/Button"
import Selector, { OnSelectOption } from "../../app/components/UI/Selector"
import Weapon from "../../app/components/Standoff/Weapon"
import Price from "../../app/helpers/Price"
import { ClientAPI } from "../../app/api/client"
import { openCase } from "../../app/api/actions"
import { Article } from "../../app/components/formatting/article"
import { Link } from "react-router-dom"
import { classWithModifiers } from "../../resources/utils"
import { WeaponProps } from "../../resources/interfaces/weapon"
import shuffleArray from "../../resources/utils/shufle"
// Images
import { ReactComponent as SVGArrow } from "../../assets/svg/arrow.svg"
import { ReactComponent as SVGTriangle } from "../../assets/svg/triangle.svg"

type CasePageStatus = "waiting" | "running" | "finished"

interface CasePagePoprs {
  title?: string
  items?: WeaponProps[]
  caseId: number
}

interface CasePageState {
  status: CasePageStatus
  indent: string | null
  multiplier: number
  prizeItems: WeaponProps[]
  scrollItems: WeaponProps[]
}

class CasePage extends PureComponent<CasePagePoprs, CasePageState> {

  initialState: CasePageState = {
    status: "waiting",
    indent: null,
    multiplier: 1,
    prizeItems: [],
    scrollItems: []
  }

  constructor(props: any) {
    super(props)

    this.state = {
      ...this.state,
      ...this.initialState
    }
  }

  setOpenAmount(option: OnSelectOption) {
    this.setState({ multiplier: Number(option.children) })
  }

  setStatus(status: CasePageStatus) {
    this.setState({ status })
  }

  reset() {
    this.setState(this.initialState)
  }

  run() { 
    ClientAPI
      .query(openCase(this.props.caseId, this.state.multiplier))
      .then(response => {
        if (response?.payload?.items && this.props.items) {
          this.setState({
            status: "running",
            prizeItems: this.props.items,
            scrollItems: shuffleArray(this.props.items)
          })
        }
      })
  }

  onScrollingEnd() {
    console.log("Animation Ended")
    this.setStatus("finished")
    // this.reset()
  }

  render() {
    return (
      <div className="case-page">
        {this.state.status === "waiting" && this.renderPreview()}
        {this.state.status === "running" && <CasePageScrolling onScrollingEnd={() => this.onScrollingEnd()} {...this.state} />}
        {this.state.status === "finished" && this.renderFinal()}
      </div>
    )
  }

  renderPreview() {
    return (
      <div className="case-page-preview">
        <img src="/assets/images/case.png" alt="case" className="case-page-preview__image" />
        <div className="case-page-preview__buttons">
          <Button padding="1.25em" color="yellow" keyPress="Enter" onClick={() => this.run()}>Открыть [Enter]</Button>
          <Button padding="1.25em" color="green">{(new Price(190)).toString()}</Button>
          <Button padding="1.25em" keyPress="f" color="yellow" onClick={() => this.run()}>Открыть [F]</Button>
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

  renderFinal() {
    const item = this.state.prizeItems[0]
    
    // const rarity = 
    const drop = {
      // name: "M4A4 — Lizard",
      ...item,
      image: "/assets/images/Frost-Wyrm.png",
      modifiers: [item.class_name?.toLowerCase()]
    }
    return (
      <div className="case-final">
        <Article title="Ваш дроп" type="center">Вы выиграли следующие скины</Article>
        <div className={classWithModifiers("case-final-drop", drop.modifiers)}>
          <div className="case-final-drop__container">
            
            <div className="case-final-drop__inner">
              <div className="case-final-drop__scroll">
                <div className="case-final-drop__drop">

                  <div className={classWithModifiers("case-final-drop__triangles", drop.modifiers)}>
                    <SVGTriangle />
                    <SVGTriangle />
                    <SVGTriangle />
                  </div>
                  <div className="case-final-drop__name">{drop.name} {drop.subname}</div>
                  <div className="case-final-drop__skin">
                    <SVGTriangle />
                    <img src={drop.image} alt="skin image" className="case-final-drop__image" />
                  </div>
                  
                </div>
              </div>
              <div className="case-final-drop__buttons">
                <Button className="case-final-drop__button">Продать за 241 ₽</Button>
                <Button className="case-final-drop__button">В контракт</Button>
              </div>
            </div>
            
            <div className="case-final-arrow case-final-arrow--left">
              <div className="case-final-arrow__icon">
                <SVGArrow />
              </div>
            </div>
            <div className="case-final-arrow case-final-arrow--right">
              <div className="case-final-arrow__icon">
                <SVGArrow />
              </div>
            </div>
          </div>
        </div>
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
            <Button padding="1.5em 3.5em">Попробовать еще</Button>
            <Button padding="1.5em 3.5em" color="yellow">Продать  всё за 190 ₽</Button>
          </div>
        </div>
      </div>
    )
  }
}

function CasePageScrolling({ onScrollingEnd, multiplier, scrollItems }: CasePageState & { onScrollingEnd: () => void }) {
  const [indent, setIndent] = useState<number | null>(null)
  const [innerRef, setInnerRef] = useState<HTMLElement | null>(null)
  console.log(123);
  
  function calcIndent(ref: HTMLElement) {
    const target = ref.children[10] as HTMLElement // 40 is index of target to scroll to

    if (target) {
      const { offsetLeft, offsetWidth } = target
      const halfWindowWidth = window.innerWidth / 2
      const halfChildWidth = offsetWidth / 2
      
      setIndent(offsetLeft - halfWindowWidth + offsetWidth - halfChildWidth)
    } else {
      if (process.env.NODE_ENV === "development") {
        console.error("lastChild is empty")
      }
    }
  }

  useEffect(() => {
    if (innerRef) {
      const calcIndentEvent = () => calcIndent(innerRef)
      calcIndentEvent()

      window.addEventListener("resize", calcIndentEvent)
      return () => {
        window.removeEventListener("resize", calcIndentEvent)
      }
    }
  }, [innerRef])

  return (
    <div className="case-page-scroll" style={{ "--weapon-scroll-x": indent + "px" } as any}>
      {[...Array(multiplier)].map((_, key) => (
        <div className="case-page-scroll__section" key={key}>
          <div className="case-page-scroll__inner" ref={setInnerRef} onTransitionEnd={onScrollingEnd}>
            {scrollItems.map(weapon => <Weapon key={"scroll_weapon_" + weapon.id} {...weapon} />)}
          </div>
        </div>
      ))}
    </div>
  )
}

export default CasePage
