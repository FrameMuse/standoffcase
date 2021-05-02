/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

// STAFF
import { ClientAPI } from "app/api/client"
import { useSelector } from "react-redux"
import { fetchBonusActivation, fetchUserBonuses } from "../../app/api/actions"
import { BranchContainer, BranchHeader, BranchSection } from "../../app/components/formatting/branch"
import QueryWithCover from "../../app/components/other/QueryWithCover"
import Button from "../../app/components/UI/Button"
import DetailBonusBox from "../wheel/DetailBonusBox"

export default function Bonuses() {
  return (
    <BranchSection>
      <BranchHeader title="Сражения" desc={"Гражданин, Вы имеете при себе " + 3 + " бонуса"}>
        <Button>Получить бонус</Button>
      </BranchHeader>
      <BranchContainer>
        <BonusesContainer />
      </BranchContainer>
    </BranchSection>
  )
}

export function BonusesContainer() {
  const user = useSelector(state => state.user)
  function activate(id: number) {
    ClientAPI
      .query(fetchBonusActivation(id))
  }
  return (
    <QueryWithCover requireAuth action={fetchUserBonuses(user.id)}>
      {({ payload }) => {
        const bonusesCount: Record<number, number> = {}

        const bonuses = payload.filter(bonus => {
          const prevCount = bonusesCount[bonus.item_id]
          const currCount = bonusesCount[bonus.item_id] = (prevCount || 0) + 1

          if (currCount >= 2) {
            return false
          }

          return true
        })

        return (
          <div className="bonuses-container">
            {bonuses.map((bonus, index) => (
              <DetailBonusBox {...bonus} id={bonus.item_id} count={bonusesCount[bonus.item_id]} onClick={() => activate(bonus.item_id)} key={"bonus_box_" + index} />
            ))}
          </div>
        )
      }}
    </QueryWithCover>
  )
}
