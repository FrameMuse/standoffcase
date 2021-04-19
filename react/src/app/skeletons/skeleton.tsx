/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

// SCSS
import "../../assets/scss/components/skeleton.scss"

export default function Skeleton({ width, height, children }: { width?: string, height?: string; children?: any }) {
  if (children) return children
  return (
    <div className="skeleton" style={{ width, height }} />
  )
}
