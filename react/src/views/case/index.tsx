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
            <Article title={casePageTranslation.title} type="center">
              {casePageTranslation.desc}
            </Article>
          )}
          <CasePage {...payload} />
          <Inventory items={payload.items} />
        </CaseContext.Provider>
      )}
    </QueryWithCover>
  );
}
