/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

// SCSS
import "../../assets/scss/components/skeleton.scss"

export default function Skeleton({ width, height }: { width?: string, height?: string }) {
  return (
    <div className="skeleton" style={{ width, height }}>
      
    </div>
  )
}
