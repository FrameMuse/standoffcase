/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import FrequentQuestions from "views/support/FrequentQuestions"
import { fetchBattleInfo } from "../../app/api/actions"
import { Article } from "../../app/components/formatting/article"
import BonusLevel from "../../app/components/other/BonusLevel"
import QueryWithCover from "../../app/components/other/QueryWithCover"
import WeaponList from "../../app/components/Standoff/WeaponList"
import useTranslation from "../../resources/hooks/useTranslation"
import { RegularObject } from "../../resources/interfaces/Object"
import { ViewProps } from "../../resources/interfaces/router"
import Battle from "./battle"

export default ({ location, history }: ViewProps<{ battleId?: number }>) => {
  const state: { battle_id: number } | undefined = location.state as any
  const { cases } = useTranslation()

  if (!state) {
    history.replace("/battles", undefined)
    return null
  }

  return (
    <>
      <QueryWithCover requireAuth action={fetchBattleInfo(state.battle_id)}>
        {function ({ payload }) {
          const caseTranslation = (cases as RegularObject)[payload.battle.case.id]
          return (
            <div className="battle">
              <Article type="center" title="Сражение">
                {caseTranslation?.title || "Unknown"}
              </Article>
              <Battle {...payload} />
              <BonusLevel />
              <div className="battle-inventory">
                <Article type="center" title="Ты можешь получить" />
                <div className="case-inventory__container">
                  {/* <WeaponsList weapons={Array(50).fill(weapon)} /> */}
                  <WeaponList items={payload.items} />
                </div>
              </div>
            </div>
          )
        }}
      </QueryWithCover>
      <FrequentQuestions defaultQuestion="battles" />
    </>
  )
}
