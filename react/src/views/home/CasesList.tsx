/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import useTranslation from "../../resources/hooks/useTranslation";
import { CasesListProps } from "../../resources/interfaces/case";
import CasePreview from "./CasePreview";

export default function CasesList(props: CasesListProps) {
  const { themes, cases } = useTranslation()
  const themeTranslation = (themes as any)[props.theme] || {}
  return (
    <div className="cases-list">
      <div className="cases-list__header">
        <h2 className="cases-list__title">{themeTranslation.title}</h2>
        <p className="cases-list__desc">{themeTranslation.desc}</p>
      </div>
      <div className="cases-list__container">
        {props.cases.map((caseProps, key) => {
          const caseTranslation = (cases as any)[caseProps.id]
          return (
            <CasePreview key={"case_preview_" + key} {...caseTranslation} {...caseProps} />
          )
        })}
      </div>
    </div>
  );
}
