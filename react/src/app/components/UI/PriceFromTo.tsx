/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import InputPrice from "./InputPrice";
// SCSS
import "../../../assets/scss/components/price-from-to.scss"

interface PriceFromToProps {
  to: string
  from: string
}

export default function PriceFromTo({ from, to }: PriceFromToProps) {
  return (
    <div className="price-from-to">
      <span className="price-from-to__text">от</span>
      <InputPrice currency="$" defaultValue={from} />
      <span className="price-from-to__text">до</span>
      <InputPrice currency="$" defaultValue={to} />
    </div>
  )
}
