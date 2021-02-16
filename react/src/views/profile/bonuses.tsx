/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

// STAFF
import { useSelector } from "react-redux"
import { useHistory } from "react-router-dom"
import { ProfileContext } from "."
import { fetchBattles } from "../../app/api/actions"
import { BranchContainer, BranchHeader, BranchSection } from "../../app/components/formatting/branch"
import QueryWithCover from "../../app/components/other/QueryWithCover"
import BattleBox from "../../app/components/Standoff/BattleBox"
import Button from "../../app/components/UI/Button"
import Skeleton from "../../app/skeletons/skeleton"
import { WeaponProps } from "../../resources/interfaces/weapon"
import { BonusBox } from "../../app/components/Standoff/BonusBox"

export default function Bonuses() {
  return (
    <BranchSection>
      <BranchHeader title="Сражения" desc={"Гражданин, Вы имеете при себе " + 3 + " бонуса"}>
        <Button>Получить бонус</Button>
      </BranchHeader>
      <BranchContainer>
        <div className="bonuses-container">
          <BonusBox />
          <BonusBox />
          <BonusBox />
          <BonusBox />
          <BonusBox />
          <BonusBox />
          <BonusBox />
          <BonusBox />
          <BonusBox />
        </div>
      </BranchContainer>
    </BranchSection>
  )
}
