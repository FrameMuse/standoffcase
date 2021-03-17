/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import Price from "../../app/helpers/Price";

export interface CasePreviewType {
  id: number
  title: string
  image: string
  cashback: number
  is_bonus: number // Boolean
  is_cashback: number // Boolean

  free: { count: number } | null
}

export interface CasesListProps {
  id: number
  theme: string
  cases: CasePreviewType[]
}
