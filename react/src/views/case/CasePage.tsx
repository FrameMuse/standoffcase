/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { PureComponent } from "react"
import { ViewProps } from "../../resources/interfaces/router"
import Button from "../../app/components/UI/Button"
import Selector, { OnSelectOption } from "../../app/components/UI/Selector"
import Weapon from "../../app/components/Standoff/Weapon"
import Price from "../../app/helpers/Price"
// SVG
import "../../assets/scss/views/case-page.scss"

type CasePageStatus = "waiting" | "running" | "finished"

interface CasePagePoprs {
  title?: string
}

interface CasePageState {
  status: CasePageStatus
  indent: string
  openAmount: number
}

class CasePage extends PureComponent<CasePagePoprs, CasePageState> {

  initialState: CasePageState = {
    status: "waiting",
    indent: "50%",
    openAmount: 1
  }

  constructor(props: any) {
    super(props)

    this.state = {
      ...this.state,
      ...this.initialState
    }
  }

  setOpenAmount(option: OnSelectOption) {
    this.setState({ openAmount: Number(option.children) })
  }

  setStatus(status: CasePageStatus) {
    this.setState({ status })
  }

  reset() {
    this.setState(this.initialState)
  }

  run() {
    this.setStatus("running")

  }

  onAnimationStart() {
    console.log("Animation Started")
  }

  onAnimationEnd() {
    console.log("Animation Ended")
    this.reset()
  }

  render() {
    console.log(this.state, this.props);
    
    return (
      <div className="case-page">
        {this.state.status === "waiting" && this.renderPreview()}
        {this.state.status === "running" && this.renderScrolling()}
        
      </div>
    )
  }

  renderPreview() {
    return (
      <div className="case-page-preview">
        <img src="/assets/images/case.png" alt="case" className="case-page-preview__image" />
        <div className="case-page-preview__buttons">
          <Button color="yellow">Открыть [Enter]</Button>
          <Button color="green">{(new Price(190)).toString()}</Button>
          <Button keyPress="f" color="yellow" onClick={() => this.run()}>Открыть [F]</Button>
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

  renderScrolling() {
    const { openAmount, indent } = this.state
    return (
      <div className="case-page-scroll">
        {[...Array(openAmount)].map((_, key) => (
          <div className="case-page-scroll__section" key={key}>
            <div className="case-page-scroll__inner" style={{ "--x-indent": indent } as any} onTransitionEnd={() => this.onAnimationEnd()} onAnimationStart={() => this.onAnimationStart()} onAnimationEnd={() => this.onAnimationEnd()}>
              {[...Array(35)].map((_, key) => (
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
}

export default CasePage
