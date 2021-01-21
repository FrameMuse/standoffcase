/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { Action } from "react-fetching-library";
import { CasesListProps } from "../../resources/interfaces/case";

interface GetCasesRequest {
  themes: string[]
  lists: CasesListProps[]
}

export const getCases: Action<GetCasesRequest> = {
  endpoint: '/case/list',
  method: 'GET',
}
