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
      <div className="case-preview__image-section">
        {/* <svg className="case-preview__image">
          <defs>
            <filter id="colorMask2">
              <feFlood flood-color="#bed6f4" result="flood" />
              <feComponentTransfer result="flood">
                <feFuncR type="linear" slope="0.25" />
                <feFuncG type="linear" slope="0.25" />
                <feFuncB type="linear" slope="0.25" />
              </feComponentTransfer>
              <feComponentTransfer result="flood">
                <feFuncR type="discrete" tableValues="0 0" />
                <feFuncG type="discrete" tableValues="0 0.1" />
                <feFuncB type="discrete" tableValues="0 0.1" />
              </feComponentTransfer>
              <feColorMatrix type="matrix" values="0.3333 0.3333 0.3333 0 0
                0.3333 0.3333 0.3333 0 0
                0.3333 0.3333 0.3333 0 0
                0 0 0 1 0" />
              <feColorMatrix type="contrast" result="flood" values="-1" />
              <feComposite in="SourceGraphic" in2="flood" operator="arithmetic" k1="1" k2="0" k3="0" k4="0" />
            </filter>
          </defs>
          <image width="100%" height="100%" href={getCaseImage(props.id)} filter="url(#colorMask2)" />
        </svg> */}
        <img src={getCaseImage(props.id)} alt={"Case " + props.title} className="case-preview__image" />
        {(Boolean(props.is_bonus) || Boolean(props.is_cashback)) && (
          <div className="case-preview-benefits">
            {Boolean(props.is_bonus) && (
              <BenefitCirlce symbol="B" color="orange" desc={"+ " + props.price * 0.1 + " Б за открытие этого кейса"} />
            )}
            {Boolean(props.is_cashback) && (
              <BenefitCirlce symbol="%" color="green" desc={"+" + props.cashback.toPrice() + " вернётся кэшбеком на баланс"} />
            )}
          </div>
        )}
      </div>
      <div className="case-preview__title">{props.title}</div>
      {
        Boolean(props.price) && (
          <div className="case-preview__bottom">
            <div className="case-preview__price">
              <span className="case-preview__text">{props.price.toPrice()}</span>
            </div>
            {Boolean(props.oldPrice) && (
              <div className="case-preview__old-price">
                <span className="case-preview__text case-preview__text--dark">{props.oldPrice.toPrice()}</span>
              </div>
            )}
          </div>
        )
      }

interface BenefitCirlceProps {
  symbol: string
  color?: "orange" | "green"
  desc: string
}

function BenefitCirlce(props: BenefitCirlceProps) {
  return (
    <div className="case-preview-benefits__inner">
      <div className={classWithModifiers("case-preview-benefits__circle", [props.color])}>
        <span className="case-preview-benefits__symbol">{props.symbol}</span>
      </div>
      <div className="case-preview-benefits__field">
        <p className="case-preview-benefits__desc">{props.desc}</p>
      </div>
    </div>
  )
}
