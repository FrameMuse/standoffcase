/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

// SCSS
import { useState } from "react"
import "../../../assets/scss/components/bonus-level.scss"
// STAFF
import { ReactComponent as SVGChevron } from "../../../assets/svg/chevron-left.svg"
import { classWithModifiers } from "../../../resources/utils"
import { Article } from "../formatting/article"
import If from "../UI/If"
import LevelImage from "../UI/LevelImage"

export default function BonusLevel() {
  const [display, setDisplay] = useState(true)
  const modifiers: string[] = []

  if (!display) {
    modifiers.push("active")
  }

  return (
    <div className="bonus-level">
      <div className="bonus-level__container">
        <Article className="bonus-level-article" modifiers={[!display && "closed"]} title="Уровень">
          Открыв этот кейс ты получешь + <em>300</em> XP
          </Article>
        <div className={classWithModifiers("bonus-level__content", [!display && "closed"])}>
          <div className="bonus-level__idk">
            <div className="bonus-level__inner">
              <div className="bonus-level-bar">
                <div />
                <div className={classWithModifiers("bonus-level-bar__line", [])} />
                <div className="bonus-level-bar__dataset">
                  <div className="bonus-level-bar__text">0 XP</div>
                  <div className="bonus-level-bar__text">Осталось 100 XP</div>
                </div>
              </div>
              <div className="bonus-level__bars">
                <XPBar prefix="У вас" xp={900} percent={50} color="yellow" />
                <XPBar prefix="Будет" xp={1200} percent={35} color="green" />
              </div>
            </div>
            <div className="bonus-level__level">
              <LevelImage level={5} />
            </div>
          </div>
        </div>
        <div className="bonus-level__hide-button" onClick={() => setDisplay(!display)}>
          <div className={classWithModifiers("bonus-level__chevron", modifiers)}>
            <SVGChevron />
          </div>
        </div>
      </div>
    </div>
  )
}

function XPBar({ xp, percent, color, prefix }: { prefix?: string; xp: number, percent: number, color?: "yellow" | "green" }) {
  if (xp === 0 || percent === 0) return null
  const modifiers: string[] = []

  if (color) {
    modifiers.push(color)
  }

  if (percent >= 100) {
    modifiers.push("full")
  }

  return (
    <div className="bonus-level-bar" style={{ width: percent + "%" }}>
      <div className="bonus-level-bar__text">{prefix} {xp} XP</div>
      <div className={classWithModifiers("bonus-level-bar__line", modifiers)} />
      <div />
    </div>
  )
}
