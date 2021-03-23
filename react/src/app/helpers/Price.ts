/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { ComplicatedString } from "../../resources/interfaces/Class"
import { Currency } from "../../resources/interfaces/price"
import Translation from "../controllers/Translation"


class Price extends ComplicatedString {
  public value: number
  public static currency: Currency = Translation.settings.defaultCurrency
  public constructor(amount: number) {
    super()

    this.value = amount
  }
  public static convertAndFormat(number: number, currency = true) {
    const options = {
      style: 'currency',
      currency: currency ? Price.currency.name : undefined,
      minimumFractionDigits: 0,
      maximumFractionDigits: 2
    }
    return (number * Price.currency.convertion).toLocaleString("ru", options)
  }

  public toString() {
    return Price.convertAndFormat(this.value)
  }
}

Number.prototype.toPrice = function () {
  return Price.convertAndFormat(Number(this))
}

export default Price
