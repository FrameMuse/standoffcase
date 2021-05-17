/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import AuthRequired from "app/components/other/AuthRequired"
import RaritySelector from "app/components/Standoff/RaritySelector"
import DisplayButton from "app/components/UI/DisplayButton"
import { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import useTranslation from "resources/hooks/useTranslation"
import { inter } from "resources/utils"
import { CompactFilters } from "views/profile/inventory"
import { getUserInventory, fetchUpgradesList } from "../../app/api/actions"
import Branch, { BranchContainer, BranchHeader, BranchSection, BranchSidebar } from "../../app/components/formatting/branch"
import Error from "../../app/components/other/Error"
import Loader from "../../app/components/other/Loader"
import { InventoryContainer } from "../../app/components/Standoff/LocalInventory"
import { WeaponProps } from "../../app/components/Standoff/Weapon"
import WeaponList from "../../app/components/Standoff/WeaponList"
import Skeleton from "../../app/skeletons/skeleton"
import useMutableQuery from "../../resources/hooks/useCacheQuery"
import { Filters } from "../../resources/interfaces/game"
import { WeaponDropProps, WeaponItemProps, WeaponRarity } from "../../resources/interfaces/weapon"

export default (props: { setChance: React.Dispatch<React.SetStateAction<number>> }) => {
  const upgrade = useSelector(state => state.upgrade)
  return (
    <Branch>
      <BranchSidebar style={{ width: "40em" }}>
        <AuthRequired>
          <Inventory />
        </AuthRequired>
      </BranchSidebar>
      <Upgrades drop={upgrade.drop || null} {...props} />
    </Branch>
  )
}

function Inventory() {
  const dispatch = useDispatch()
  const user = useSelector(state => state.user)
  const [drop, setDrop] = useState<WeaponDropProps | null>(null)
  const [rarity, setRarity] = useState<WeaponRarity>()
  const { loading, error, payload, query } = useMutableQuery(getUserInventory(user.id, "active", { rarity }))
  const upgrade = useTranslation(trans => trans.views.upgrade)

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
      <Error {...payload?.error} onClick={query} />
    )
  }
  return (
    <>
      <BranchHeader type="small" desc={(loading || !payload) ? <Skeleton width="10em" /> : (inter(upgrade.inventory?.desc, { itemsCount: payload.items.total }))} title={upgrade.inventory?.title}>
        <RaritySelector onSelect={setRarity} />
      </BranchHeader>
      <BranchContainer>
        {(loading || !payload) ? (
          <Loader />
        ) : (
          <InventoryContainer filter={drop => drop.item.price >= 0.2} update={query} exept={[drop?.id || 0]} action={[upgrade.inventory?.action || "", setInventoryDrop]} drops={payload.items.data} />
        )}
      </BranchContainer>
    </>
  )
}

function Upgrades({ drop, setChance }: { drop: WeaponDropProps | null; setChance: React.Dispatch<React.SetStateAction<number>> }) {
  const dispatch = useDispatch()

  const [weapon, setWeapon] = useState<WeaponItemProps | null>(null)
  const [filters, setFilters] = useState<Partial<Filters>>()
  const [displayFilters, setDisplayFilters] = useState(false)

  const { error, loading, payload } = useMutableQuery(fetchUpgradesList(filters))

  useEffect(() => payload && setChance(payload.bonus_chance), [payload])

  const upgrade = useTranslation(trans => trans.views.upgrade)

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
      <BranchHeader title={upgrade.inventory?.title} desc={loading ? <Skeleton width="10em" /> : inter(upgrade.inventory?.title, { itemsCount: payload?.count })}>
        <DisplayButton onChange={setDisplayFilters}>{displayFilters ? "Спрятать" : "Показать"} фильтры</DisplayButton>
      </BranchHeader>
      <CompactFilters filters={filters} onChange={setFilters} display={displayFilters} />
      <BranchContainer>
        {loading && <Loader />}
        {error && <Error {...payload?.error} />}
        {!error && !loading && payload && (
          <WeaponList exept={[weapon?.id || 0, (drop?.item?.id || 0)]} action={[upgrade.inventory?.action || "", setUpgradeWeapon]} items={payload.items.data} />
        )}
      </BranchContainer>
    </BranchSection>
  )
}
