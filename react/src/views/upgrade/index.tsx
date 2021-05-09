/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { Article } from "../../app/components/formatting/article"
import Features from "../../app/components/formatting/features"
import { ViewProps } from "../../resources/interfaces/router"
import Inventory from "./inventory"
import UpgradeMaster from "./UpgradeMaster"

// SVG
import { ReactComponent as SVGIcon } from "../../assets/svg/exit.svg"
import { useState } from "react"
import { WeaponDropProps, WeaponItemProps } from "../../resources/interfaces/weapon"
import AuthRequired from "app/components/other/AuthRequired"
import FrequentQuestions from "views/support/FrequentQuestions"
import useTranslation from "resources/hooks/useTranslation"
import useRestrictedArea from "resources/hooks/useRestrictedArea"

export default (props: ViewProps) => {

  const upgrade = useTranslation(trans => trans.views.upgrade)
  return (
    <>
      <Article title={upgrade.title}>
        {upgrade.desc}
      </Article>
      <div className="upgrade">
        {/* <AuthRequired> */}
        <UpgradeMaster />
        <Inventory />
        {/* </AuthRequired> */}
        {/* <Features>
        <Features.Feature title="Открывайте кейсы" icon={<SVGIcon />} />
        <Features.Feature title="Положите любые предметы в контракт" icon={<SVGIcon />} />
        <Features.Feature title="Получите рандомный предмет" icon={<SVGIcon />} />
        <Features.Feature title="Получите предмет от нашего бота или продайте сайту по цене Steam" icon={<SVGIcon />} />
      </Features> */}
        <FrequentQuestions defaultQuestion="upgrades" />
      </div>
    </>
  )
}
