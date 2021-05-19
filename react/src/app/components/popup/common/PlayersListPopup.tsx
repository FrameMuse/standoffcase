/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { fetchGiveawayLoadMore } from "app/api/actions";
import MutuableQuery, { QueryProvider, useContextQuery } from "app/components/other/MutuableQuery";
import React, { useEffect, useState } from "react";
import { debounce } from "resources/utils/snippets";
import { PopupDefaultLayout } from "../PopupProvider";
import { PlayerListProps } from "./Bonus3kPopup";

export default function PlayersListPopup(props: PlayerListProps) {
  return (
    <PopupDefaultLayout>
      <QueryProvider action={fetchGiveawayLoadMore(0)}>
        <PlayersListContainer {...props} />
      </QueryProvider>
    </PopupDefaultLayout>
  )
}

function PlayersListContainer(props: PlayerListProps) {
  const { payload, modifyPayload } = useContextQuery<ReturnType<typeof fetchGiveawayLoadMore>>()
  const [shouldLoad, setShouldLoad] = useState(false)
  // useEffect(() => {
  //   function reflow(top: number) {
  //     if (contentRef) {
  //       const { scrollHeight } = contentRef


  //     }
  //   }
  //   const event = debounce((event: React.event) => {
  //     if (!event.isTrusted) return
  //     reflow(event.currentTarget)
  //   }, 100)
  //   contentRef?.addEventListener("scroll", event)
  //   return () => {
  //     contentRef?.removeEventListener("scroll", event)
  //   }
  // }, [contentRef])
  function onScroll(event: React.UIEvent<HTMLDivElement>) {
    const SCROLL_THRESHOLD = 100 // Pixels
    const { offsetHeight, scrollHeight, scrollTop } = event.currentTarget
    const height = scrollHeight - offsetHeight
    // console.log(height, scrollHeight, scrollTop);

    if (!event.isTrusted) return
    if ((height - scrollTop) > SCROLL_THRESHOLD) return
    // console.log(123);

    // debounce(() => {
    setShouldLoad(true)
    // }, 100)
  }
  useEffect(() => {
    if (shouldLoad) {
      console.log("ok");
      modifyPayload({
        ...payload,
        list: [
          ...payload.list,
          123 as any
        ]
      })

      setShouldLoad(false)
    }
  }, [shouldLoad])
  return (
    <div onScroll={onScroll} className="player-lest">
      {[...Array(50), ...payload.list].map((player, index) => (
        <img src="" className="player-list__player" key={"avatar_" + index} alt={player as any} />
      ))}
    </div>
  )
}
