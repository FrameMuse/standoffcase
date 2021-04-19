/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { classWithModifiers } from "../../../resources/utils"

import "../../../assets/scss/components/article.scss"

export interface ArticleProps {
  title: any
  type?: "left" | "center" | "dependent"
  className?: string
  children?: any
}

export function Article(props: ArticleProps) {
  const rootClassName = props.className || "page-article"
  return (
    <div className={classWithModifiers(rootClassName, [props.type || "left"])}>
      <h2 className={rootClassName + "__title"}>{props.title}</h2>
      {props.children && <p className={rootClassName + "__text"}>{props.children}</p>}
    </div>
  )
}
