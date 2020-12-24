import React from 'react'

export default function Logo({ name = "standoffcase" }) {
  return (
    <div className="logo">
      <img
        src={getLogo(name, ".png")}
        alt={name + " logo"}
        className="logo__image"
      />
    </div>
  )
}

function getLogo(name: string, ext: string) {
  const path = "../assets/img/logos/"
  const logo = path + name + ext

  return logo
}
