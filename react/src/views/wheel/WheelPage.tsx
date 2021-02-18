/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

// SCSS
import "../../assets/scss/views/wheel.scss"
// Wheel Images
import WheelPodium from "../../assets/images/podium.png"
// STAFF
import { PureComponent } from "react"
import { classWithModifiers, easeInOutQuad } from "../../resources/utils"
import ButtonTool from "../../app/components/UI/ButtonTool"
import { ReactComponent as SVGTriangleTop } from "../../assets/svg/wheel-triangle-top.svg"
import { ReactComponent as SVGTriangleBottom } from "../../assets/svg/wheel-triangle-bottom.svg"

type WheelPageStatus = "waiting" | "running" | "finished"

interface WheelPagePoprs {
  title: string
}

interface WheelPageState {
  status: WheelPageStatus
  duration: number
  increment: number
  currentInterTriangle: number | null
}

class WheelPage extends PureComponent<Partial<WheelPagePoprs>, WheelPageState> {

  initialState: WheelPageState = {
    status: "waiting",
    duration: 5000, // Mileseconds,
    increment: 50, // Increment Step
    currentInterTriangle: null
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
    this.setStatus("running")
    this.animateWheelSite(() => {
      this.nextTriangle()
    }).then(() => {
      this.setStatus("finished")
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

  animateWheelSite(callback: () => void) {
    return new Promise<void>((resolve => {
      const { duration, increment } = this.state
      let currentTime = 0

      function animate() {
        if (currentTime < duration) {
          currentTime += easeInOutQuad(currentTime, 0, increment, duration) + increment
          setTimeout(animate, increment)
          callback()
        } else {
          resolve()
        }
      }

      animate()
    }))
  }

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
        <div className="wheel-site">
        <img src={WheelPodium} alt="wheel podium" className="wheel-site__podium" />
          {this.renderWheelSite()}
        </div>
      </div>
    )
  }

  renderWheelSite() {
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

          modifiers.push(index)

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
}

export default WheelPage
