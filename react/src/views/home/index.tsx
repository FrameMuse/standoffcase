/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { getCases } from "../../app/api/actions"
import useCacheQuery from "../../resources/hooks/useCacheQuery"
import Banners from "./banners"
import CasesLists from "./cases_lists"
import Filters from "./filters"
import Menu from "./menu"

export default () => {
  const { loading, error, payload } = useCacheQuery(getCases);
  
  if (error || !payload) return null

  return (
    <main>
      <Banners />
      <Filters />
      <Menu themes={payload?.themes} defaultTopic="summer_pack" />
      <CasesLists lists={payload?.lists} />
    </main>
  )
}
