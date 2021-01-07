/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import CasePreview, { CasePreviewType } from "./CasePreview";

export interface CasesList {
  title: string;
  desc: string;
  cases: CasePreviewType[];
}
export default function CasesList(props: CasesList) {
  return (
    <div className="cases-list">
      <div className="cases-list__header">
        <h2 className="cases-list__title">{props.title}</h2>
        <p className="cases-list__desc">{props.desc}</p>
      </div>
      <div className="cases-list__container">
        {props.cases.map((caseProps, key) => (
          <CasePreview key={"case_preview_" + key} {...caseProps} />
        ))}
      </div>
    </div>
  );
}
