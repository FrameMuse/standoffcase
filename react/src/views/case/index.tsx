/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { Article } from "../../app/components/formatting/article";
import { ViewProps } from "../../resources/interfaces/router";
import CasePage from "./CasePage";
import Inventory from "./inventory";
// import { useQuery } from "react-fetching-library";
import { getCasePage } from "../../app/api/actions";
import useTranslation from "../../resources/hooks/useTranslation";
// SCSS
import "../../assets/scss/views/case.scss"
import useCacheQuery from "../../resources/hooks/useCacheQuery";
import QueryWithCover from "../../app/components/other/QueryWithCover";
import { Fragment } from "react";



export default (props: ViewProps<{ caseId: number }>) => {
  const { caseId } = props.match.params
  // const { payload } = useCacheQuery(getCasePage(caseId))
  const translation = useTranslation()
  const casePageTranslation = (translation.cases as any)[caseId] || {}
  return (
    <QueryWithCover action={getCasePage(caseId)}>
      {({ payload }) => (
        <Fragment>
          <Article title={casePageTranslation.title} type="center">
            {casePageTranslation.desc}
          </Article>
          {payload && <CasePage {...payload} />}
          <Inventory items={payload?.items} />
        </Fragment>
      )}
    </QueryWithCover>
  );
}
