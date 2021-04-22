/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { useSelector } from "react-redux";
import useTranslation from "../../resources/hooks/useTranslation";
import { CasePreviewProps, CasesListProps } from "../../resources/interfaces/case";
import CasePreview from "./CasePreview";

export default function CasesList(props: CasesListProps) {
  const modes = useSelector(state => state.modes)
  const { fromToRange, search } = useSelector(state => state.filters)

  const cases = useTranslation(trans => trans.cases)
  const themeTranslation = useTranslation(trans => trans.themes[props.theme])

  function dropZeroPrice(caseProps: CasePreviewProps) {
    if (!modes.demo) {
      return true
    }

    return caseProps.price > 0
  }

  /**
   * 
   * Filter predicate
   * + Drop all cases which aren't in price range
   */
  function casePriceRange(caseProps: CasePreviewProps): boolean {
    if (!fromToRange || caseProps.price <= 0) {
      return true
    }

    if (caseProps.price < fromToRange.from) {
      return false
    }

    if (fromToRange.to && (caseProps.price > fromToRange.to)) {
      return false
    }

    return true
  }

  function caseNameSearch(caseProps: CasePreviewProps): boolean {
    const caseTitle = cases[caseProps.id]?.["title"]?.toLowerCase() || [""]

    for (const letter of search.toLowerCase()) {
      if (!caseTitle.includes(letter)) {
        return false
      }
    }

    return true
  }

  const filteredCases = props.cases.filter(dropZeroPrice).filter(casePriceRange).filter(caseNameSearch)

  if (filteredCases.length === 0) {
    return null
  }

  return (
    <div className="cases-list">
      <div className="cases-list__header">
        <h2 className="cases-list__title">{themeTranslation.title}</h2>
        <p className="cases-list__desc">{themeTranslation.desc}</p>
      </div>
      <div className="cases-list__container">
        {filteredCases.map((caseProps, key) => {
          const caseTranslation = cases[caseProps.id]
          return (
            <CasePreview key={"case_preview_" + key} {...caseTranslation} {...caseProps} />
          )
        })}
      </div>
    </div>
  );
}
