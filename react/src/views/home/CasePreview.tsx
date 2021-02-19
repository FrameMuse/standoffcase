/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { Link } from "react-router-dom"
import useTranslation from "../../resources/hooks/useTranslation"
import { CasePreviewType } from "../../resources/interfaces/case"
import { getCaseImage } from "../../resources/utils"

export default function CasePreview(props: CasePreviewType) {
  useTranslation()
  return (
    <div className="case-preview">
      <img src={getCaseImage(props.id)} alt={"Case " + props.title} className="case-preview__image" />
      <div className="case-preview__title">{props.title}</div>
      <div className="case-preview__bottom">
        <div className="case-preview__price">
          <span className="case-preview__text">{props.price.toPrice()}</span>
        </div>
        <div className="case-preview__old-price">
          <span className="case-preview__text case-preview__text--dark">{props.oldPrice.toPrice()}</span>
        </div>
      </div>
      <Link className="ghost" to={"/case/" + props.id} />
    </div>
  )
}
