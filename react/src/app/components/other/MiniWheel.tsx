/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

// SCSS
import "../../../assets/scss/components/mini-wheel.scss"
// IMAGES
import WheelImage from "../../../assets/images/mini-wheel.png"
import { Link } from "react-router-dom"
import { useSelector } from "react-redux"

export default function MiniWheel() {
  const user = useSelector(state => state.user)
  return (
    <div className="mini-wheel">
      <div className="mini-wheel__content">
        <div className="mini-wheel__shadow" />
        {/* @ts-ignore */}
        <span className="mini-wheel__count">{user.upgradesCount}</span>
        <p className="mini-wheel__desc">Доступно вращений</p>
        <img src={WheelImage} alt="wheel image" className="mini-wheel__image"/>
      </div>
      <Link className="ghost" to="/wheel/free" />
    </div>
  )
}
