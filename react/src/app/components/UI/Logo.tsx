/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

// SCSS
import { Link } from 'react-router-dom'
import '../../../assets/scss/components/logo.scss'

export default function Logo({ name = "standoffcase", unlink = false }) {
  return (
    <div className="logo">
      <img
        src={getLogo(name, ".png")}
        alt={name + " logo"}
        className="logo__image"
      />
      {!unlink && <Link className="ghost" to="/" />}
    </div>
  )
}

function getLogo(name: string, ext: string) {
  const path = "/assets/images/logos/"
  const logo = path + name + ext

  return logo
}
