/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import Price from "../../app/helpers/Price"
import CasesList from "./CasesList"
import { CasePreviewType, CasesListProps } from "../../resources/interfaces/case"
// import { CasePreviewType } from "./CasePreview"
// SCSS
import "../../assets/scss/views/cases-lists.scss"

const TestCasePreview: CasePreviewType = {
  id: "vagina",
  title: "Спасение",
  image: "/assets/images/case.png",
  price: new Price(190),
  oldPrice: new Price(590)
}

function CasesLists({ lists }: { lists?: CasesListProps[] }) {
  return (
    <div className="cases-lists">
      {lists?.map(list => <CasesList key={"cases_list_id_" + list.id} {...list} />)}
      {/* <CasesList
        title="Летняя серия"
        desc="Получай дополнительный опыт за открытие весенней коллекции"
        cases={[TestCasePreview, TestCasePreview, TestCasePreview, TestCasePreview, TestCasePreview]}
      />
      <CasesList
        title="Летняя серия"
        desc="Получай дополнительный опыт за открытие весенней коллекции"
        cases={[TestCasePreview, TestCasePreview, TestCasePreview, TestCasePreview, TestCasePreview]}
      />
      <CasesList
        title="Летняя серия"
        desc="Получай дополнительный опыт за открытие весенней коллекции"
        cases={[TestCasePreview, TestCasePreview, TestCasePreview, TestCasePreview, TestCasePreview]}
      />
      <CasesList
        title="Летняя серия"
        desc="Получай дополнительный опыт за открытие весенней коллекции"
        cases={[TestCasePreview, TestCasePreview, TestCasePreview, TestCasePreview, TestCasePreview]}
      />
      <CasesList
        title="Летняя серия"
        desc="Получай дополнительный опыт за открытие весенней коллекции"
        cases={[TestCasePreview, TestCasePreview, TestCasePreview, TestCasePreview, TestCasePreview]}
      /> */}
    </div>
  )
}

export default CasesLists
