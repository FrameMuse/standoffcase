/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { BranchContainer, BranchHeader, BranchSection } from "../../app/components/formatting/branch";
import UpgradeBox from "../../app/components/Standoff/UpgradeBox";
import ButtonTool from "../../app/components/UI/ButtonTool";

export default function Upgrades() {
  return (
    <BranchSection>
      <BranchHeader title="Апгрейды" desc={"Вы совершили " + 5 + " апгрейдов"}>
        <ButtonTool padding="1.75em 3em">Новый апгрейд</ButtonTool>
      </BranchHeader>
      <BranchContainer>
        <UpgradeBox />
      </BranchContainer>
    </BranchSection>
  )
}
