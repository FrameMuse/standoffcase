/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { CSSProperties, Fragment, useEffect, useState } from "react";

// type TimerTemplate = "seconds" | "minutes" | "hours" | "day" | "month" | "year"

interface TimerProps {
  date: Date;
  // entries: TimerTemplate[];
  autoUpdate?: number;
  style?: CSSProperties;
}

export default function Timer(props: TimerProps) {
  const [diffDate, setDiffDate] = useState(getNewDiffDate())
  const time = diffDate.toLocaleDateTime().split(",")[1]
  function getNewDiffDate() {
    return (
      new Date((props.date.getTime() - Date.now()) || 0)
    )
  }
  // function getDateEntry(template: TimerTemplate) {
  //   return ({
  //     seconds: diffDate.getSeconds(),
  //     minutes: diffDate.getMinutes(),
  //     hours: diffDate.getHours(),
  //     day: diffDate.getDay(),
  //     month: diffDate.getMonth(),
  //     year: diffDate.getFullYear(),
  //   })[template]
  // }
  useEffect(() => {
    const interval = setInterval(() => {
      setDiffDate(getNewDiffDate())
    }, props.autoUpdate || 250)

    return () => {
      clearInterval(interval)
    }
  }, [props.date])
  return (
    <div className="timer" style={props.style}>
      {time.split(":").map((entry, index) => (
        <Fragment key={"entry_" + index}>
          <div className="timer__entry">{entry}</div>
          <div className="timer__spliiter">:</div>
        </Fragment>
      ))}
    </div>
  )
}
