/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

// SCSS
import { Link } from 'react-router-dom'
import '../../../assets/scss/components/logo.scss'

export default function Logo({ url = "/assets/images/logos/standoffcase.png", link = "/", unlink = false }) {
  return (
    <div className="logo">
      <img
        src={url}
        alt={"logo"}
        className="logo__image"
      />
      {!unlink && <Link className="ghost" to={link} />}
    </div>
  )
}
