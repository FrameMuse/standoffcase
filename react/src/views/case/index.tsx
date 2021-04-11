/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { Article } from "../../app/components/formatting/article";
import { ViewProps } from "../../resources/interfaces/router";
import CasePage from "./CasePage";
import Inventory from "./inventory";
import { getCasePage } from "../../app/api/actions";
import useTranslation from "../../resources/hooks/useTranslation";
// SCSS
import "../../assets/scss/views/case.scss"
import QueryWithCover from "../../app/components/other/QueryWithCover";
import { useState } from "react";
import CaseContext from "./CaseContext";
import { classWithModifiers } from "../../resources/utils";
import FrequentQuestions from "views/support/FrequentQuestions";

export default (props: ViewProps<{ caseId: number }>) => {
  const { caseId } = props.match.params

  const translation = useTranslation()
  const casePageTranslation = (translation.cases as any)[caseId] || {}

  const [pageArticle, setPageArticle] = useState(true)
  return (
    <QueryWithCover action={getCasePage(caseId)}>
      {({ payload }) => (
        <CaseContext.Provider value={{ setPageArticle }}>
          {pageArticle && (
            <Article title={casePageTranslation.title} type="center" prefix="case-page-article">
              {casePageTranslation.desc}
            </Article>
          )}
          {pageArticle && (Boolean(payload.case.is_cashback) || Boolean(payload.case.is_bonus)) && (
            <div className="case-benefits">
              <div className="case-benefits__container">
                {Boolean(payload.case.is_cashback) && (
                  <CaseBenefit symbol="B" color="green" desc={"+" + payload.case.cashback.toPrice() + " Б за открытие этого кейса"} />
                )}
                {Boolean(payload.case.is_bonus) && (
                  <CaseBenefit symbol="%" color="orange" desc={"+" + (payload.case.price * 0.1).toFixed(2) + " за открытие этого кейса"} />
                )}
              </div>
            </div>
          )}
          <CasePage {...payload} />
          <Inventory items={payload.items} />
          <FrequentQuestions defaultQuestion="cases" />
        </CaseContext.Provider>
      )}
    </QueryWithCover>
  );
}

interface CaseBenefitProps {
  symbol: string;
  color?: "orange" | "green";
  desc: string;
}

function CaseBenefit(props: CaseBenefitProps) {
  return (
    <div className="case-benefits__benefit">
      <div className={classWithModifiers("case-benefits__circle", [props.color])}>
        <span className="case-benefits__symbol">{props.symbol}</span>
      </div>
      <span className="case-benefits__desc">{props.desc}</span>
    </div>
  )
}
