/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import Banners from "./banners"
import CasesLists from "./cases_lists"
import Filters from "./filters"
import Menu from "./menu"

export default () => (
  <main>
    <Banners />
    <Filters />
    <Menu default="summer_pack" />
    <CasesLists />
  </main>
)
