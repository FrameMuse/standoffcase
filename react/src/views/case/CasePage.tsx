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
// Images
import { ReactComponent as SVGTriangle } from "../../assets/svg/triangle.svg"
import { classWithModifiers } from "../../resources/utils"

type CasePageStatus = "waiting" | "running" | "finished"

interface CasePagePoprs {
  title?: string
  caseId: number
}

interface CasePageState {
  status: CasePageStatus
  indent: string | null
  multiplier: number
}

class CasePage extends PureComponent<CasePagePoprs, CasePageState> {

  initialState: CasePageState = {
    status: "waiting",
    indent: null,
    multiplier: 1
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
    
    this.setState({
      status: "running",
      // indent: 
    })
    
    ClientAPI
      .query(openCase(this.props.caseId, this.state.multiplier))
      .then(response => {
        console.log(response)
      })
  }

  onScrollingEnd() {
    console.log("Animation Ended")
    this.reset()
  }

  render() {
    return (
      <div className="case-page">
        {this.state.status === "waiting" && this.renderPreview()}
        {this.state.status === "running" && <CasePageScrolling onScrollingEnd={() => this.onScrollingEnd()} {...this.state} />}
        {this.state.status === "finished" && <CasePageFinal />}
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
}

function CasePageScrolling({ onScrollingEnd, multiplier }: CasePageState & { onScrollingEnd: () => void }) {
  const [indent, setIndent] = useState<number | null>(null)
  const [innerRef, setInnerRef] = useState<HTMLElement | null>(null)
  
  function calcIndent() {
    if (innerRef) {
      const target = innerRef.children[40] as HTMLElement // 40 is index of target to scroll to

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
    } else {
      if (process.env.NODE_ENV === "development") {
        console.error("innerRef is empty")
      }
    }
  }

  useEffect(() => {
    calcIndent()

    window.addEventListener("resize", calcIndent)

    return () => {
      window.removeEventListener("resize", calcIndent)
    }
  }, [innerRef])

  return (
    <div className="case-page-scroll" style={{ "--weapon-scroll-x": indent + "px" } as any}>
      {[...Array(multiplier)].map((_, key) => (
        <div className="case-page-scroll__section" key={key}>
          <div className="case-page-scroll__inner" ref={setInnerRef} onTransitionEnd={onScrollingEnd}>
            {[...Array(50)].map((_, key) => (
              <Weapon
                key={key}
                name="AWP"
                skin="Asiimov"
                image="/assets/images/awp.png"
                price={85.37}
                rarity="legendary"
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

function CasePageFinal() {
  const rarity = "common"
  const drop = {
    name: "M4A4 — Lizard",
    image: "/assets/images/Frost-Wyrm.png",
    modifiers: [rarity]
  }
  return (
    <div className="case-final">
      <Article title="Ваш дроп" type="center">Вы выиграли следующие скины</Article>
      <div className={classWithModifiers("case-final-drop", drop.modifiers)}>
        <div className="case-final-drop__container">
          <div className="case-final-drop__scroll">
            <div className="case-final-drop__drop">

              <div className={classWithModifiers("case-final-drop__triangle", drop.modifiers)}>
                <SVGTriangle />
              </div>
              <div className="case-final-drop__name">{drop.name}</div>
              <div className="case-final-drop__skin">
                <SVGTriangle />
                <img src={drop.image} alt="skin image" className="case-final-drop__image"/>
              </div>
              
            </div>
          </div>
          <div className="case-final-drop__buttons">
            <Button className="case-final-drop__button">Продать за 241 ₽</Button>
            <Button className="case-final-drop__button">В контракт</Button>
          </div>
        </div>
      </div>
      <div className="case-final__bottom">
        <div className="case-final-info">
          <div className="case-final-info__circle">
            <div className="case-final-info__icon">!</div>
          </div>
          <div className="case-final-info__text">
            Все выигранные предметы можно вывести 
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

export default CasePage
