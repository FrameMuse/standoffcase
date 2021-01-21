/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { useQuery } from "react-fetching-library"
import { getCases } from "../../app/api/actions"
import Banners from "./banners"
import CasesLists from "./cases_lists"
import Filters from "./filters"
import Menu from "./menu"

export default () => {
  const { loading, error, payload } = useQuery(getCases);

  console.log('====================================');
  console.log(payload, error, loading);
  console.log('====================================');
  
  return (
    <main>
      <Banners />
      <Filters />
      <Menu themes={payload?.themes} defaultTopic="summer_pack" />
      <CasesLists lists={payload?.lists} />
    </main>
  )
}
