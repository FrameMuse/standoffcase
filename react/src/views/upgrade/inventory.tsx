/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import RaritySelector from "app/components/Standoff/RaritySelector"
import { createContext, useContext, useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { getUserInventory, fetchUpgradesList } from "../../app/api/actions"
import Branch, { BranchContainer, BranchHeader, BranchSection, BranchSidebar } from "../../app/components/formatting/branch"
import Error from "../../app/components/other/Error"
import Loader from "../../app/components/other/Loader"
import QueryWithCover from "../../app/components/other/QueryWithCover"
import { InventoryContainer } from "../../app/components/Standoff/LocalInventory"
import Weapon, { WeaponProps } from "../../app/components/Standoff/Weapon"
import WeaponList from "../../app/components/Standoff/WeaponList"
import PriceFromTo from "../../app/components/UI/PriceFromTo"
import Search from "../../app/components/UI/Search"
import Skeleton from "../../app/skeletons/skeleton"
import useCacheQuery from "../../resources/hooks/useCacheQuery"
import { Filters } from "../../resources/interfaces/game"
import { WeaponDropProps, WeaponItemProps, WeaponRarity } from "../../resources/interfaces/weapon"

const UpgradeContext = createContext<WeaponDropProps | null>(null)

export default () => {
  const dispatch = useDispatch()
  const user = useSelector(state => state.user)
  const [drop, setDrop] = useState<WeaponDropProps | null>(null)
  const [rarity, setRarity] = useState<WeaponRarity>()
  const { loading, error, payload, reload } = useCacheQuery(getUserInventory(user.id, "active", { rarity }))

  function setInventoryDrop(drop: WeaponDropProps) {
    setDrop(drop)
    dispatch({
      type: "UPDATE/SET",
      payload: {
        drop
      }
    })
  }

  if (error) {
    return (
      <Error code={payload?.error || -670001} onClick={() => reload()} />
    )
  }

  return (
    <Branch>
      <BranchSidebar style={{ width: "40em" }}>
        <BranchHeader type="small" desc={(loading || !payload) ? <Skeleton width="10em" /> : ("Всего " + payload.items.total + " предметов")} title="Доступно для обмена:">
          <RaritySelector onSelect={setRarity} />
        </BranchHeader>
        <BranchContainer>
          {(loading || !payload) ? (
            <Loader />
          ) : (
            <InventoryContainer exept={[drop?.id || 0]} action={["Выбрать", setInventoryDrop]} drops={payload.items.data} />
          )}
        </BranchContainer>
      </BranchSidebar>
      <Upgrades drop={drop} />
    </Branch>
  )
}

function Upgrades({ drop }: { drop: WeaponDropProps | null }) {
  const dispatch = useDispatch()

  const [weapon, setWeapon] = useState<WeaponItemProps | null>(null)
  const [filters, setFilters] = useState<Partial<Filters>>()

  const { error, loading, payload } = useCacheQuery(fetchUpgradesList(filters))

  function setUpgradeWeapon(weapon: WeaponProps) {
    setWeapon(weapon.item)
    dispatch({
      type: "UPDATE/SET",
      payload: {
        weapon: weapon.item
      }
    })
  }

  useEffect(() => {
    if (!drop) return
    const { price } = drop.item

    setFilters(filters => ({
      ...filters,
      minPrice: price * 1.35,
      maxPrice: price * 3.5,
    }))
  }, [drop])

  return (
    <BranchSection>
      <BranchHeader title="Апгрейд предметы" desc={loading ? <Skeleton width="10em" /> : "Всего " + payload?.count + " предметов"}>
        <Search placeholder="Название скина" onChange={event => setFilters({ ...filters, name: event.target.value })} />
        <PriceFromTo from={filters?.minPrice || 0} to={filters?.maxPrice || 0} onChange={data => setFilters({ ...filters, ...data })} />
      </BranchHeader>
      <BranchContainer>
        {loading && <Loader />}
        {error && <Error code={payload?.error} />}
        {!error && !loading && payload && (
          <WeaponList exept={[weapon?.id || 0, (drop?.item?.id || 0)]} action={["Выбрать", setUpgradeWeapon]} items={payload.items.data} />
        )}
      </BranchContainer>
    </BranchSection>
  )
}
