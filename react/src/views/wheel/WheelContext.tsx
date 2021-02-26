/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { createContext } from "react";
import { QueryResponse } from "react-fetching-library";

export const WheelContext = createContext<{
  loading: boolean;
  reload: Function;
} & Required<QueryResponse<number[]>> | null>(null);
