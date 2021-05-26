/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

export default function OuterLink(props: HTMLAnchorElement["attributes"]) {
  return (
    <a
      {...props}
      target="_blank"
      rel="noopener noreferrer"
    />
  )
}
