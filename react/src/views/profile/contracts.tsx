/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { BranchContainer, BranchHeader, BranchSection } from "../../app/components/formatting/branch";
import ContractBox from "../../app/components/Standoff/ContractBox";
import Button from "../../app/components/UI/Button";

export default function Contracts() {
  return (
    <BranchSection>
      <BranchHeader title="Контракты" desc={3 + " созданных контракта"}>
        <Button padding="2em 3.5em">Новый контракт</Button>
      </BranchHeader>
      <BranchContainer>
        <ContractBox />
        <ContractBox />
      </BranchContainer>
    </BranchSection>
  )
}
