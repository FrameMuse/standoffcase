/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

// SCSS
import "../../assets/scss/views/cases-lists.scss"
// STAFF
import CasesList from "./CasesList"
import { CasesListProps } from "../../resources/interfaces/case"
import { useSelector } from "react-redux"

function CasesLists({ lists }: { lists?: CasesListProps[] }) {
  const filters = useSelector(state => state.filters)

  function listsFilter(list: CasesListProps): boolean {
    if (filters.menuChoice && (list.theme !== filters.menuChoice)) {
      return false
    }

    return true
  }

  return (
    <div className="cases-lists">
      {lists?.filter(listsFilter).map(list => (
        <CasesList key={"cases_list_id_" + list.id} {...list} />
      ))}
    </div>
  )
}

export default CasesLists
