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
import { getUserInventory, getUserStats } from "../../app/api/actions";
import { WeaponDropProps } from "../../resources/interfaces/weapon";
import Standoff from "../../app/controllers/Standoff";
import useMutableQuery from "../../resources/hooks/useCacheQuery";
import Error from "../../app/components/other/Error";
import Loader from "../../app/components/other/Loader";
import ProfileDrop from "./drop";
import useAddNotify from "resources/hooks/useAddNotify";
import Popup from "app/controllers/Popup";
import ConfirmPopup from "app/components/popup/common/ConfirmPopup";
import Empty from "app/components/other/Empty";
import { useContextQuery } from "app/components/other/MutuableQuery";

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
  const { loading: profileLoading, payload: profile } = useContextQuery<ReturnType<typeof getUserStats>, null>()

  useTranslation()
  const addNotify = useAddNotify()

  const user = useSelector(state => state.user)
  const [except, setExcept] = useState<number[]>([])
  const [exeptPrice, setExeptPrice] = useState<number>(0)
  const [filters, setFilters] = useState<Partial<Filters>>()
  const [displayFilters, setDisplayFilters] = useState(false)

  const { error, loading: inventoryLoading, payload: inventory, query } = useMutableQuery(getUserInventory(user.id, "history", filters))

  function removeDrop({ id, item }: WeaponDropProps) {
    query()
    // setExcept([...except, id])
    // setExeptPrice(exeptPrice + item.price)
  }

  function sellAllWeapons() {
    if (!inventory?.items?.total) {
      addNotify("Невозможно продать все вещи")

      return
    }

    Popup.open(ConfirmPopup, {
      onSubmit() {
        Standoff
          .sellAll()
          .then(() => query())
      }
    })
  }

  const totalPrice = (inventory?.sum || 0) - exeptPrice

  return (
    <BranchSection>
      <BranchHeader title="Ваши предметы" desc={profileLoading ? <Skeleton width="10em" /> : "Всего " + ((profile?.items || 0) - except.length) + " предметов"}>
        <Row>
          <Button onClick={sellAllWeapons}>
            <span>Продать все предметы </span>
            <span className="green-color">{(totalPrice < 0 ? 0 : totalPrice)?.toPrice()}</span>
          </Button>
          <DisplayButton onChange={setDisplayFilters}>{displayFilters ? "Спрятать" : "Показать"} фильтры</DisplayButton>
        </Row>
      </BranchHeader>
      <CompactFilters onChange={setFilters} display={displayFilters} />
      <BranchContainer>
        {error && <Error {...inventory?.error} />}
        {inventoryLoading && <Loader />}
        {!inventoryLoading && inventory?.items?.data && (
          <div className="weapons-container">
            {inventory.items.data.map((drop, index) => !except.includes(drop.id) && (
              <ProfileDrop {...drop} shouldRemoveDrop={removeDrop} key={"weapon_" + index} />
            ))}
          </div>
        )}
        {!error && !inventoryLoading && (inventory?.items?.data?.length || 0) <= 0 && (
          <Empty>
            Как видино - ничего нету
          </Empty>
        )}
      </BranchContainer>
    </BranchSection>
  )
}
