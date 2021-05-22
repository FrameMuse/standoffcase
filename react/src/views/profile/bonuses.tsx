/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

// STAFF
import { ClientAPI } from "app/api/client"
import Empty from "app/components/other/Empty"
import Standoff from "app/controllers/Standoff"
import { useSelector } from "react-redux"
import useTranslation from "resources/hooks/useTranslation"
import BrowserHistory from "resources/stores/BrowserHistory"
import { inter } from "resources/utils"
import { fetchBonusActivation, fetchUserBonuses } from "../../app/api/actions"
import { BranchContainer, BranchHeader, BranchSection } from "../../app/components/formatting/branch"
import MutuableQuery, { QueryCunsumer, QueryProvider, useContextQuery } from "../../app/components/other/MutuableQuery"
import Button from "../../app/components/UI/Button"
import DetailBonusBox from "../wheel/DetailBonusBox"

export default function Bonuses() {
  const user = useSelector(state => state.user)
  const trans = useTranslation(trans => trans.views.profile.branch.bonuses)
  return (
    <BranchSection>
      <MutuableQuery requireAuth action={fetchUserBonuses(user.id)}>
        {({ payload }) => (
          <>
            <BranchHeader title={trans.title} desc={inter(trans.desc, { bonusesCount: payload.length })}>
              <Button onClick={() => BrowserHistory.push("/wheel/free")}>{trans.getMore}</Button>
            </BranchHeader>
            <BranchContainer>
              <BonusesContainer />
            </BranchContainer>
          </>
        )}
      </MutuableQuery>
    </BranchSection>
  )
}

export interface BonusProps {
  item_id: number
  status: number
  item: {
    condition: number
  }
}

export function BonusesContainer() {
  const trans = useTranslation(trans => trans.general.emptyBlock)
  const { loading, payload } = useContextQuery<ReturnType<typeof fetchUserBonuses>>()
  const bonusesCount: Record<number, number> = {}
  const bonuses = payload.filter(bonus => {
    const prevCount = bonusesCount[bonus.item_id]
    const currCount = bonusesCount[bonus.item_id] = (prevCount || 0) + 1

    if (currCount >= 2) {
      return false
    }

    return true
  })

  if (!loading && !payload) {
    return <Empty link="/bonuses">{trans.toBonuses}</Empty>
  }

  return (
    <div className="bonuses-container">
      {bonuses.map((bonus, index) => (
        <DetailBonusBox {...bonus} id={bonus.item_id} count={bonusesCount[bonus.item_id]} onClick={() => Standoff.activateBonus(bonus)} key={"bonus_box_" + index} />
      ))}
    </div>
  )
}
