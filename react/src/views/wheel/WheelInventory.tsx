/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { useContext } from "react"
import { Article } from "../../app/components/formatting/article"
import { BonusBox } from "../../app/components/Standoff/BonusBox"
import { WheelContext } from "./WheelContext"

export default function WheelInventory() {
  const context = useContext(WheelContext)
  const bonuses = context?.payload || []
  return (
    <>
      <Article title="Инвентарь" type="center">
        Может выпасить
      </Article>
      <div className="wheel-inventory">
        {bonuses.map((bonusId, index) => (
          <BonusBox id={bonusId} key={"bonus_box_" + index} />
        ))}
      </div>
    </>
  )
}
