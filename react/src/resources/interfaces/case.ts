/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import Price from "../../app/helpers/Price";

export interface CasePreviewType {
  id: string | number
  title: string
  image: string
  price: Price
  oldPrice: Price
}

export interface CasesListProps {
  id: number
  theme: string
  cases: CasePreviewType[]
}
