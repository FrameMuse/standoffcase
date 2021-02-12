/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { useMemo } from "react";

interface IfProps {
  state?: boolean
  children: any
}

export default function If({ state, children }: IfProps) {
  const Expensive = useMemo(() => children, [children])

  if (state ?? true) {
    return Expensive
  } else {
    return null
  }
}
