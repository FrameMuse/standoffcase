/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { createContext } from "react";

export default createContext<{ setPageArticle: React.Dispatch<React.SetStateAction<boolean>>; multiplier: number; setMultiplier: React.Dispatch<React.SetStateAction<number>>; query: Function }>({ query: () => { }, multiplier: 1, setMultiplier: () => { }, setPageArticle: (state: boolean | ((prevState: boolean) => boolean)) => state });
