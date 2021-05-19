/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { BranchContainer, BranchHeader, BranchSection } from "../../app/components/formatting/branch";
import Row from "../../app/components/UI/Row";
import DisplayButton from "../../app/components/UI/DisplayButton";
import PriceFromTo from "../../app/components/UI/PriceFromTo";
import Search from "../../app/components/UI/Search";
import { useEffect, useState } from "react";
import RaritySelector from "../../app/components/Standoff/RaritySelector";
import Skeleton from "../../app/skeletons/skeleton";
import useTranslation from "../../resources/hooks/useTranslation";
import { Filters } from "../../resources/interfaces/game";
import Button from "../../app/components/UI/Button";
import { useSelector } from "react-redux";
import { getActionT, getUserInventory, getUserStats } from "../../app/api/actions";
import { WeaponDropProps } from "../../resources/interfaces/weapon";
import Standoff from "../../app/controllers/Standoff";
import useMutableQuery from "../../resources/hooks/useCacheQuery";
import Error from "../../app/components/other/Error";
import Loader from "../../app/components/other/Loader";
import ProfileDrop, { ProfileDropCallbackType } from "./drop";
import useAddNotify from "resources/hooks/useAddNotify";
import Popup from "app/controllers/Popup";
import ConfirmPopup from "app/components/popup/common/ConfirmPopup";
import Empty from "app/components/other/Empty";
import { QueryCunsumer, QueryPaggination, QueryProvider, useContextQuery } from "app/components/other/MutuableQuery";
import ClientSocket from "app/socket/ClientSocket";
import { PopupDefaultLayout } from "app/components/popup/PopupProvider";
import usePopupContext from "resources/hooks/usePopupContext";
import ErrorWithdrawCancelledPopup from "app/components/popup/errors/ErrorWithdrawCancelledPopup";

export function CompactFilters({ onChange, display, filters }: { filters?: Partial<Filters>, onChange: (filters: Partial<Filters>) => void, display: boolean }) {
  const [innerFilters, setInnerFilters] = useState<Partial<Filters>>(filters || { minPrice: 0, maxPrice: 0 })
  useEffect(() => filters && setInnerFilters({ ...filters }), [filters])
  function setFilters(filters: Partial<Filters>) {
    onChange(filters)
    setInnerFilters(filters)
  }
  return (
    <BranchContainer style={{ display: display ? undefined : "none" }}>
      <Row>
        <Search width="15em" placeholder="Название скина" value={innerFilters.name} onChange={event => setFilters({ ...innerFilters, name: event.target.value })} />
        <PriceFromTo from={innerFilters.minPrice} to={innerFilters.maxPrice} onChange={data => setFilters({ ...innerFilters, ...data })} />
        <RaritySelector onSelect={rarity => setFilters({ ...innerFilters, rarity })} />
        <Button onClick={() => setFilters({ name: "", minPrice: 0, maxPrice: 0 })}><em className="red-color">Сброс</em></Button>
      </Row>
    </BranchContainer>
  )
}

export default function Inventory() {
  const { loading: profileLoading, payload: profile, modifyPayload, mutate } = useContextQuery<ReturnType<typeof getUserStats>, null>()
  useTranslation()

  const user = useSelector(state => state.user)
  const [filters, setFilters] = useState<Partial<Filters>>()
  const [displayFilters, setDisplayFilters] = useState(false)

  function updateItemsCount(items?: number) {
    if (!profile || !items) return

    modifyPayload({
      ...profile,
      items: profile.items + items
    })
  }

  return (
    <BranchSection>
      <QueryProvider unsuspend action={getUserInventory(user.id, "history", filters)}>
        <QueryCunsumer<ReturnType<typeof getUserInventory>, null>>
          {({ payload, query }) => (
            <BranchHeader title="Ваши предметы" desc={profileLoading ? <Skeleton width="10em" /> : "Всего " + ((profile?.items || 0)) + " предметов"}>
              <Row>
                <Button onClick={() => Standoff.sellAll().then(query).then(() => profile?.items && updateItemsCount(-profile.items))}>
                  <span>Продать все предметы </span>
                  <span className="green-color">{payload?.sum?.toPrice()}</span>
                </Button>
                <DisplayButton onChange={setDisplayFilters}>{displayFilters ? "Спрятать" : "Показать"} фильтры</DisplayButton>
              </Row>
            </BranchHeader>
          )}
        </QueryCunsumer>
        <CompactFilters onChange={setFilters} display={displayFilters} />
        <InventoryContainer updateItemsCount={updateItemsCount} />
        <FiltersMutation filters={filters} />
        <NotifyPopupUpdater />
      </QueryProvider>
    </BranchSection>
  )
}

function FiltersMutation({ filters }: { filters?: Partial<Filters> }) {
  const user = useSelector(state => state.user)
  const { mutate } = useContextQuery()
  useEffect(() => {
    mutate(getUserInventory(user.id, "history", filters))
  }, [filters])
  return null
}

function InventoryContainer({ updateItemsCount }: { updateItemsCount: (items: number) => void }) {
  type Action = ReturnType<typeof getUserInventory>
  const { loading, payload, modifyPayload } = useContextQuery<Action, null>()

  useEffect(() => {
    ClientSocket.add("WITHDRAW_UPDATE_STATUS", socketPayload => {
      updateDropStatus(socketPayload.status, socketPayload.drop_id)
      if (socketPayload.status === 7) {
        updateItemsCount(-1)
      }
    })
    return () => {
      ClientSocket.delete("WITHDRAW_UPDATE_STATUS")
    }
  }, [payload])

  if (loading || !payload) {
    return (
      <BranchContainer>
        <div className="weapons-container">
          <Skeleton width="100%" height="14.75em" />
          <Skeleton width="100%" height="14.75em" />
          <Skeleton width="100%" height="14.75em" />
          <Skeleton width="100%" height="14.75em" />
          <Skeleton width="100%" height="14.75em" />
          <Skeleton width="100%" height="14.75em" />
        </div>
      </BranchContainer>
    )
  }

  function editDropStatusInArray(status: number, dropId: number, drops: WeaponDropProps[]) {
    const drop = drops.find(drop => drop.id === dropId)
    if (drop) {
      const dropIndex = drops.indexOf(drop)

      // console.log(drops, drops[dropIndex], "pikachu")

      drops.splice(dropIndex, 1, { ...drop, status })
      // console.log(drops[dropIndex], "pikachu")
    }
    return drops
  }

  function updateDropStatus(status: number, dropId: number) {
    if (!payload) return
    // console.log(arguments, "pikachu");
    modifyPayload({
      ...payload,
      items: {
        ...payload.items,
        data: editDropStatusInArray(status, dropId, [...payload.items.data])
      }
    })
  }

  function callback(type: ProfileDropCallbackType, drop: WeaponDropProps) {
    // console.log(arguments, "pikachu");
    switch (type) {
      case "sold":
        updateDropStatus(2, drop.id);
        updateItemsCount(-1)
        break;
      case "withdrew":
        updateDropStatus(6, drop.id);
        break;

      default:
        break;
    }
  }
  const drops = payload.items.data
  return (
    <BranchContainer>
      <QueryPaggination use="items">
        <div className="weapons-container">
          {drops.map(drop => (
            <ProfileDrop {...drop} callback={callback} key={"drop_" + drop.id} />
          ))}
        </div>
      </QueryPaggination>
      {drops.length <= 0 && <Empty />}
    </BranchContainer>
  )
}

type WidthdrawNotifyList = getActionT<ReturnType<typeof getUserInventory>>["withdrawNotify"]

function NotifyPopupUpdater() {
  const { payload } = useContextQuery<ReturnType<typeof getUserInventory>, null>()
  const notifies = payload?.withdrawNotify
  function showNotifyPopup(drop: WidthdrawNotifyList[0]) {
    Popup.open(ErrorWithdrawCancelledPopup, {
      drop,
      closable: false
    })
  }
  useEffect(() => {
    // if (!notifies) return
    notifies?.forEach(showNotifyPopup)
    // (async () => {
    //   for await (const notify of notifies) {
    //     await showNotifyPopup(notify)
    //   }
    // })()

    ClientSocket.add("WITHDRAW_NOTIFY", socketPayload => {
      showNotifyPopup(socketPayload)
    })

    return () => {
      ClientSocket.delete("WITHDRAW_NOTIFY")
    }
  }, [notifies])
  // Socket
  // useEffect(() => {
  //   if (!payload) return

  // ClientSocket.add("WITHDRAW_NOTIFY", socketPayload => {
  //   modifyPayload({
  //     ...payload,
  //     withdrawNotify: [
  //       ...notifies || [],
  //       socketPayload
  //     ]
  //   })
  // })

  //   return () => {
  //     ClientSocket.delete("WITHDRAW_NOTIFY")
  //   }
  // }, [])
  return null
}
