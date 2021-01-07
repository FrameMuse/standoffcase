/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { Link } from "react-router-dom"
import Price from "../../app/helpers/Price"
import useTranslation from "../../resources/hooks/useTranslation"

export interface CasePreviewType {
  id: string | number
  title: string
  image: string
  price: Price
  oldPrice: Price
}

export default function CasePreview(props: CasePreviewType) {
  useTranslation()
  return (
    <div className="case-preview">
      <img src={props.image} alt={"Case " + props.title} className="case-preview__image" />
      <div className="case-preview__title">{props.title}</div>
      <div className="case-preview__bottom">
        <div className="case-preview__price">
          <span className="case-preview__text">{props.price.toString()}</span>
        </div>
        <div className="case-preview__old-price">
          <span className="case-preview__text case-preview__text--dark">{props.oldPrice.toString()}</span>
        </div>
      </div>
      <Link className="ghost" to={"/case/" + props.id} />
    </div>
  )
}
