/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { Action } from "react-fetching-library";
import { CasesListProps } from "../../resources/interfaces/case";
import { WeaponProps } from "../../resources/interfaces/weapon";

// Get Cases Request
interface GetCasesRequest {
  themes: string[]
  lists: CasesListProps[]
}

export const getCases: Action<GetCasesRequest> = {
  endpoint: "/case/list",
  method: "GET",
}

// Get Case Page Request
interface GetCasePageRequest {
  case: {
    id: number
    price: number
  }
  items: WeaponProps[]
}

export const getCasePage = (caseId: number) => ({
  endpoint: "/case/get/" + caseId,
  method: "GET",
} as Action<GetCasePageRequest>)

// Open Case
interface OpenCaseRequest {
  items: WeaponProps[]
}

export const openCase = (caseId: number, multiplier: number) => ({
  endpoint: "/case/open/" + caseId + "/" + multiplier,
  method: "POST",
} as Action<OpenCaseRequest>)
