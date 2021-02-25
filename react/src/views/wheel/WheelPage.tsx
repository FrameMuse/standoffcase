/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

// Wheel Images
import WheelPodium from "../../assets/images/podium.png"
// SVG
import { ReactComponent as SVGTriangleTop } from "../../assets/svg/wheel-triangle-top.svg"
import { ReactComponent as SVGTriangleBottom } from "../../assets/svg/wheel-triangle-bottom.svg"
// STAFF
import { Fragment, PureComponent } from "react"
import { classWithModifiers, getBonusImage } from "../../resources/utils"
import ButtonTool from "../../app/components/UI/ButtonTool"
import { WheelContext } from "./WheelContext"
import { ClientAPI } from "../../app/api/client"
import { fetchWheelSpin } from "../../app/api/actions"

type WheelPageStatus = "waiting" | "running" | "finished"

interface WheelPagePoprs {
  title: string
}

interface WheelPageState {
  status: WheelPageStatus
  currentInterTriangle: number | null
}

abstract class WheelTemplate extends PureComponent<Partial<WheelPagePoprs>, WheelPageState> {
  abstract run(): void
  abstract reset(): void

  static contextType = WheelContext

  context!: React.ContextType<typeof WheelContext>

  render() {
    const { status } = this.state
    return (
      <div className="wheel-container">
        <ButtonTool
          type="magic"
          color="yellow"
          onClick={() => status === "waiting" ? this.run() : this.reset()}
          disabled={status === "running"}
          children={status === "waiting" ? "Крутить колесо" : "Сбросить колесо"}
        />
        {this.state.status === "finished" && (
          <Fragment>
            
          </Fragment>
        )}
        {this.state.status !== "finished" && (
          <div className="wheel-site">
            <img src={WheelPodium} alt="wheel podium" className="wheel-site__podium" />
            {this.renderSite()}
            {this.renderBonuses()}
          </div>
        )}
      </div>
    )
  }

  renderSite() {
    const { status, currentInterTriangle } = this.state
    const layout = [
      SVGTriangleTop,
      SVGTriangleBottom,
      SVGTriangleTop,
      SVGTriangleBottom,
      SVGTriangleTop,
      SVGTriangleBottom
    ]
    return (
      <div className="wheel-site__inner">
        {layout.map((SVGTriangle, index) => {
          const modifiers: Array<string | number> = []

          // modifiers.push(index)

          if (currentInterTriangle === index) {
            if (status === "finished") {
              modifiers.push("final")
            } else {
              modifiers.push("inter")
            }
          }

          return (
            <SVGTriangle key={index} className={classWithModifiers("wheel-site__triangle", modifiers)} />
          )
        })}
      </div>
    )
  }
  renderBonuses() {
    const bonuses = this.context?.payload || []
    return (
      <div className="wheel-bonuses">
        {bonuses.map((bonusId, index) => (
          <img src={getBonusImage(bonusId)} alt="bonus" className="wheel-bonuses__bonus" key={"bonus_" + index}/>
        ))}
      </div>
    )
  }
}

class WheelPage extends WheelTemplate {

  initialState: WheelPageState = {
    status: "waiting",
    currentInterTriangle: null
  }

  settings = {
    iterations: 50,
    baseDelay: 100,
    cubicBezier: [0.5, 0, 0, 1],
  }

  constructor(props: any) {
    super(props)

    this.state = {
      ...this.state,
      ...this.initialState
    }
  }

  setStatus(status: WheelPageStatus) {
    this.setState({ status })
  }

  reset() {
    this.setState(this.initialState)
  }

  run() {
    ClientAPI
      .query(fetchWheelSpin(1))
      .then(payload => {
        this.setState({
          status: "running",
          
        })
        this.animateWheelSite(() => {
          this.nextTriangle()
        }).then(() => {
          this.setStatus("finished")
        })
      })
  }

  nextTriangle() {
    let currentInterTriangle = this.state.currentInterTriangle || 0

    if (currentInterTriangle > 4) {
      currentInterTriangle = 0
    } else {
      currentInterTriangle++
    }

    this.setState({ currentInterTriangle })
  }

  animateWheelSite(callback: (iteration: number) => void) {
    // const ease = (t: number) => (1 + Math.sin(Math.PI*(2*t - 1))) / 2
    // const ease = (t: number) => 3*t**2 - 2*t**3
    // const ease = (t: number, ...[a, c, b, d]: number[]) => a*t**3 + b*t**2 + c*t + d
    // const ease = (t: number) => 1/t
    const ease = (t: number, ...[P1, P2, P3, P4]: number[]) => (1-t)**3*P1 + 3*(1-t)**2*t*P2 + (3*(1-t)*t**2*P3) + (t**3*P4)
    return new Promise<void>((resolve => {
      const { iterations, baseDelay, cubicBezier } = this.settings
      let iteration = 0

      function animate() {
        if (iteration < iterations) {
          const delay = baseDelay * ease(iteration / iterations, ...cubicBezier)
          setTimeout(animate, delay)
          callback(iteration++)
        } else {
          resolve()
        }
      }

      animate()
    }))
  }
}

export default WheelPage
