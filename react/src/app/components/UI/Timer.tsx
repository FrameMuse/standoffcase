/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { CSSProperties, Fragment } from "react";

export default function Timer(props: { entries: (string | number)[]; autoUpdate?: number; style?: CSSProperties }) {
  return (
    <div className="timer" style={props.style}>
      {props.entries.map((entry, index) => (
        <Fragment key={"entry_" + index}>
          <div className="timer__entry">{entry}</div>
          <div className="timer__spliiter">:</div>
        </Fragment>
      ))}
    </div>
  )
}
