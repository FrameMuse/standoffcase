/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import React from 'react'
import useTranslation from '../../resources/hooks/useTranslation'
// SCSS
import '../../assets/scss/views/banners.scss'
import { Link } from 'react-router-dom'

function Banners() {
  const translation = useTranslation()
  return (
    <div className="banners">
      {translation.views.home.banners.map((banner, index) => (
        <Banner {...banner} key={"banner_id_" + index} img={index + ".png"} />
      ))}
    </div>
  )
}

function Banner(props: { title: string, img: string, desc?: string, children?: any }) {
  return (
    <div className="banners__banner">
      <div className="banners__article">
        <div className="banners__title">{props.title}</div>
        <div className="banners__description">{props.desc || props.children}</div>
      </div>
      <img src={"/assets/images/banners/" + props.img} alt="banner preview" className="banners__preview" />
      <Link className="ghost" to="/analy" />
    </div>
  )
}

export default Banners
