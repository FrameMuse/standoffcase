/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

// SCSS
import "../../assets/scss/components/case-state.scss"
// STAFF
import { memo } from "react"
import { classAssign, classWithModifiers } from "../../resources/utils"
import Button from "../../app/components/UI/Button"

function CaseStateTemplateExp({ children, title, icon }: { children: any; title: any; icon: string }) {
  return (
    <div className="case-state">
      <span className={classAssign([classWithModifiers("case-state__icon", [icon]), "icon"])} />
      <div className="case-state__title">{title}</div>
      {children}
    </div>
  )
}

const CaseStateTemplate = memo(CaseStateTemplateExp)

function CaseProgressBar({ values, text }: { values: [number, number], text: string }) {
  return (
    <div className="case-progress-bar">
      <div className="case-progress-bar__line" style={{ "--progress": values[0] / values[1] }} />
      <div className="case-progress-bar__counter">{values[0]} из {values[1]}</div>
      {/* <div className="case-progress-bar__text">{text}</div> */}
    </div>
  )
}

export function CaseStateFulfilled() {
  return (
    <CaseStateTemplate title="Условие выполено" icon="check">
      <p className="case-state__text">
        Вы выполнили все условия. Кейс
        доступен к открытию!
      </p>
    </CaseStateTemplate>
  )
}

export function CaseStateLimitation() {
  return (
    <CaseStateTemplate title="Ограниченная серия!" icon="timer">
      <CaseProgressBar text="Кейсов осталось" values={[50, 100]} />
      <p className="case-state__text">Кейсов осталось</p>
    </CaseStateTemplate>
  )
}

export function CaseStateCondition() {
  return (
    <CaseStateTemplate title="Условия открытия" icon="warning">
      <p className="case-state__text">
        Для открытия кейса необохдимо подписаться
        на сообщество и рассылку ВК.
      </p>
      <br />
      <br />
      <Button padding="1.5em 3.5em">Подписаться</Button>
    </CaseStateTemplate>
  )
}

export default CaseStateTemplate
