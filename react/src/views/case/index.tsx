/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

// SCSS
import "../../assets/scss/views/case.scss"
// STAFF
import { Article } from "../../app/components/formatting/article"
import { ViewProps } from "../../resources/interfaces/router"
import CasePage from "./CasePage"
import Inventory from "./inventory"
import { getCasePage } from "../../app/api/actions"
import useTranslation from "../../resources/hooks/useTranslation"
import MutuableQuery from "../../app/components/other/MutuableQuery"
import { createElement, useContext, useState } from "react"
import CaseContext from "./CaseContext"
import { classWithModifiers } from "../../resources/utils"
import FrequentQuestions from "views/support/FrequentQuestions"
import { useSelector } from "react-redux"
import { TemperateCashback } from "./CaseState"
import BonusLevel from "app/components/other/BonusLevel"
import { view } from "app/Router"

export default (props: ViewProps<{ caseId: number, isBonus?: boolean }>) => {
  const { caseId, isBonus } = props.match.params
  const bonusId = useSelector(state => state.user.bonusCase?.case_id)
  const modes = useSelector(state => state.modes)

  const casePageTrans = useTranslation(trans => trans.views.case)
  const caseTranslation = useTranslation(trans => trans.cases[caseId])

  const [pageArticle, setPageArticle] = useState(true)

  if (Number(caseId) === bonusId && !isBonus) {
    return createElement(view("errors/404"))
  }

  return (
    <MutuableQuery action={getCasePage(caseId)}>
      {({ payload, query }) => {
        const [multiplier, setMultiplier] = useState(1)
        return (
          <>
            <CaseContext.Provider value={{ setPageArticle, query, multiplier, setMultiplier }}>
              <div className="case">
                {pageArticle && (
                  <Article title={caseTranslation.title} type="center" className="case-page-article">
                    {caseTranslation.desc}
                  </Article>
                )}
                {pageArticle && (Boolean(payload.case.is_cashback) || Boolean(payload.case.is_bonus)) && !modes.demo && (
                  <div className="case-benefits">
                    <div className="case-benefits__container">
                      {Boolean(payload.case.is_cashback) && (
                        <CaseBenefit symbol="%" color="green">
                          +<TemperateCashback extraValue={payload.case.cashback * multiplier} /> {casePageTrans.benefitText}
                        </CaseBenefit>
                      )}
                      {Boolean(payload.case.is_bonus) && (
                        <CaseBenefit symbol="B" color="orange">
                          {multiplier}
                            +{(payload.case.price * 0.1 * multiplier).toFixed(2)} B {casePageTrans.benefitText}
                        </CaseBenefit>
                      )}
                    </div>
                  </div>
                )}
                <CasePage {...payload} />
                {payload.case.price > 0 && !payload.case.payForBonus && (
                  <BonusLevel type="case" />
                )}
              </div>
            </CaseContext.Provider>
            <Inventory items={payload.items} />
            <FrequentQuestions defaultQuestion="cases" />
          </>
        )
      }}
    </MutuableQuery >
  )
}

interface CaseBenefitProps {
  symbol: string
  color?: "orange" | "green"
  children: any
}

function CaseBenefit(props: CaseBenefitProps) {
  return (
    <div className="case-benefits__benefit">
      <div className={classWithModifiers("case-benefits__circle", [props.color])}>
        <span className="case-benefits__symbol">{props.symbol}</span>
      </div>
      <span className="case-benefits__desc">{props.children}</span>
    </div>
  )
}
