/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

// STAFF
import { useSelector } from "react-redux"
import { fetchUserBonuses } from "../../app/api/actions"
import { BranchContainer, BranchHeader, BranchSection } from "../../app/components/formatting/branch"
import QueryWithCover from "../../app/components/other/QueryWithCover"
import Button from "../../app/components/UI/Button"
import { BonusBox } from "../../app/components/Standoff/BonusBox"

export default function Bonuses() {
  const user = useSelector(state => state.user)
  return (
    <BranchSection>
      <BranchHeader title="Сражения" desc={"Гражданин, Вы имеете при себе " + 3 + " бонуса"}>
        <Button>Получить бонус</Button>
      </BranchHeader>
      <BranchContainer>
        <QueryWithCover action={fetchUserBonuses(user.id)}>
          {({ payload }) => (
            <div className="bonuses-container">
              {payload.data.map((bonus, index) => (
                <BonusBox id={bonus.item_id} key={"bonus_box_" + index} />
              ))}
            </div>
          )}
        </QueryWithCover>
      </BranchContainer>
    </BranchSection>
  )
}
