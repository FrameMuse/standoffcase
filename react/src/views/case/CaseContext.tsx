/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { createContext } from "react";

export default createContext<{ setPageArticle: React.Dispatch<React.SetStateAction<boolean>>; query: Function }>({ query: () => { }, setPageArticle: (state: boolean | ((prevState: boolean) => boolean)) => state });
