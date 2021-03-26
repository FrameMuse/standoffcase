/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

// SCSS
import "../../../assets/scss/components/hint.scss"

export default function Hint({ indent, children }: { indent?: string, children: any }) {
  return (
    <div className="hint" style={{ "--hint-indent": indent }}>
      <div className="hint__field">
        <div className="hint__content">{children}</div>
      </div>
    </div>
  )
}
