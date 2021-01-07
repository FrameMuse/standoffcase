/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { classWithModifiers } from "../../../resources/utils"
// SVG
import "../../../assets/scss/components/article.scss"

interface ArticleProps {
  title: string
  type?: "left" | "center"
  children?: any
}

export function Article(props: ArticleProps) {
  return (
    <div className={classWithModifiers("page-article", [props.type || "left"])}>
      <h2 className="page-article__title">{props.title}</h2>
      <p className="page-article__text">{props.children}</p>
    </div>
  )
}
