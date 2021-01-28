/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { BranchContainer, BranchHeader, BranchSection } from "../../app/components/formatting/branch";
import ContractBox from "../../app/components/Standoff/ContractBox";
import ButtonTool from "../../app/components/UI/ButtonTool";

export default function Contracts() {
  return (
    <BranchSection>
      <BranchHeader title="Контракты" desc={3 + " созданных контракта"}>
        <ButtonTool padding="2em 3.5em">Новый контракт</ButtonTool>
      </BranchHeader>
      <BranchContainer>
        <ContractBox />
        <ContractBox />
      </BranchContainer>
    </BranchSection>
  )
}
