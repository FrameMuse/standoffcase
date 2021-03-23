/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { createContext, Dispatch, SetStateAction } from "react";
import { QueryResponse } from "react-fetching-library";
import { WheelPageStatus } from "./WheelPage";

export const WheelContext = createContext<{
  loading: boolean;
  reload: Function;
} & Required<QueryResponse<number[]>> & { state: { status: WheelPageStatus, setStatus: Dispatch<SetStateAction<WheelPageStatus>> } } | null>(null);
