/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { BranchContainer, BranchHeader, BranchSection } from "../../app/components/formatting/branch";
import UpgradeBox from "../../app/components/Standoff/UpgradeBox";
import Button from "../../app/components/UI/Button";

export default function Upgrades() {
  return (
    <BranchSection>
      <BranchHeader title="Апгрейды" desc={"Вы совершили " + 5 + " апгрейдов"}>
        <Button padding="1.75em 3em">Новый апгрейд</Button>
      </BranchHeader>
      <BranchContainer>
        <UpgradeBox />
      </BranchContainer>
    </BranchSection>
  )
}
