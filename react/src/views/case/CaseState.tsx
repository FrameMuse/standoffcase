/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

// SCSS
import "../../assets/scss/components/case-state.scss"
// STAFF
import { Fragment, memo, useEffect, useState } from "react"
import { classAssign, classWithModifiers } from "../../resources/utils"
import Button from "../../app/components/UI/Button"
import { CaseStateConditionProps, CaseOpenState } from "../../resources/interfaces/case"
import useTranslation from "../../resources/hooks/useTranslation"
import { useSelector } from "react-redux"

function CaseStateTemplateExp({ children, title, icon }: { children: any; title: any; icon: string }) {
  const user = useSelector(state => state.user)

  if (!user.authed) {
    return null
  }

  return (
    <div className="case-state">
      <span className={classAssign([classWithModifiers("case-state__icon", [icon]), "icon"])} />
      <div className="case-state__title">{title}</div>
      {children}
    </div>
  )
}

const CaseStateTemplate = memo(CaseStateTemplateExp)

export function CaseProgressBar({ values }: { values: [any, any] }) {
  return (
    <div className="case-progress-bar">
      <div className="case-progress-bar__line" style={{ "--progress": values[0] / values[1] }} />
      <div className="case-progress-bar__counter">{values[0]} из {values[1]}</div>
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

export function CaseStateLimitation(props: Exclude<CaseOpenState["limit"], null>) {
  const caseLimit = useSelector(state => state.caseLimit[props.id] || props.value)
  return (
    <CaseStateTemplate title="Ограниченная серия!" icon="timer">
      <CaseProgressBar values={[caseLimit, props.limit]} />
      <p className="case-state__text">Кейсов осталось</p>
    </CaseStateTemplate>
  )
}

export function CaseStateCondition({ type, value, threshold }: CaseStateConditionProps["data"]) {
  const caseStates = useTranslation(trans => trans.caseStates)

  function ConditionFragment() {
    switch (type) {
      case 1: {
        const caseCondition = caseStates.conditions?.[type]
        return (
          <Fragment>
            <p className="case-state__text">{caseCondition?.text}</p>
            <Button>{caseCondition?.button}</Button>
          </Fragment>
        )
      }

      case 2: {
        const caseCondition = caseStates.conditions?.[type]
        return (
          <Fragment>
            <p className="case-state__text">{caseCondition?.text}</p>
            <Button>{caseCondition?.button}</Button>
          </Fragment>
        )
      }

      case 3: {
        const caseCondition = caseStates.conditions?.[type]
        return (
          <Fragment>
            <p className="case-state__text">{caseCondition?.text}</p>
            <CaseProgressBar values={[value.toPrice(), threshold.toPrice()]} />
          </Fragment>
        )
      }

      default:
        return <>unknown condition type</>
    }
  }

  return (
    <CaseStateTemplate title="Условия открытия" icon="warning">
      <ConditionFragment />
    </CaseStateTemplate>
  )
}

export function TemperateCashback({ extraValue = 0 }: { extraValue?: number }) {
  const cashback = useSelector(state => state.user.cashback)
  const [value, setValue] = useState(extraValue + (cashback?.value || 0))

  useEffect(() => {
    if (!cashback) return

    const timeout = setTimeout(() => {
      setValue(0)
    }, (new Date(cashback.end).getTime() - Date.now()))

    return () => {
      clearTimeout(timeout)
    }
  }, [cashback?.end])

  return <>{value.toPrice()}</>
}

export default CaseStateTemplate
