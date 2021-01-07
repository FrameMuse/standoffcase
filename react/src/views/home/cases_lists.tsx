/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import Price from "../../app/helpers/Price"
// SCSS
import "../../assets/scss/views/cases-lists.scss"
import CasesList from "./CasesList"
import { CasePreviewType } from "./CasePreview"

const TestCasePreview: CasePreviewType = {
  id: "vagina",
  title: "Спасение",
  image: "/assets/images/case.png",
  price: new Price(190),
  oldPrice: new Price(590)
}

function CasesLists() {
  return (
    <div className="cases-lists">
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
      />
      <CasesList
        title="Летняя серия"
        desc="Получай дополнительный опыт за открытие весенней коллекции"
        cases={[TestCasePreview, TestCasePreview, TestCasePreview, TestCasePreview, TestCasePreview]}
      />
    </div>
  )
}

export default CasesLists
