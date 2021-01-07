/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { WeaponPreviewProps } from '../../../resources/interfaces/weapon'
// SCSS
import '../../../assets/scss/components/weapon-preview.scss'
import { classWithModifiers } from '../../../resources/utils'
// SVG
import { ReactComponent as TriangleSVG } from '../../../assets/svg/triangle.svg'

function WeaponPreview(props: WeaponPreviewProps) {
  return (
    <div className="weapon-preview">
      <TriangleSVG className={classWithModifiers("weapon-preview__rarity", props.rarity && [props.rarity])} />
      <img src={props.image} alt="weapon preview" className="weapon-preview__image" />
      <span className="weapon-preview__title">{props.title}</span>
    </div>
  )
}

export default WeaponPreview
