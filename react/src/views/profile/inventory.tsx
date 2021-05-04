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
import If from "../../app/components/UI/If";
import RaritySelector from "../../app/components/Standoff/RaritySelector";
import { ProfileContext } from ".";
import Skeleton from "../../app/skeletons/skeleton";
import useTranslation from "../../resources/hooks/useTranslation";
import { Filters } from "../../resources/interfaces/game";
import Button from "../../app/components/UI/Button";
import { useSelector } from "react-redux";
import { getUserInventory } from "../../app/api/actions";
import { WeaponDropProps, WeaponItemProps } from "../../resources/interfaces/weapon";
import Standoff from "../../app/controllers/Standoff";
import useCacheQuery from "../../resources/hooks/useCacheQuery";
import Error from "../../app/components/other/Error";
import Loader from "../../app/components/other/Loader";
import ProfileDrop from "./drop";
import useAddNotify from "resources/hooks/useAddNotify";
import Popup from "app/controllers/Popup";
import ConfirmPopup from "app/components/popup/common/ConfirmPopup";
import Empty from "app/components/other/Empty";

export function CompactFilters({ onChange, display }: { onChange: (filters: Partial<Filters>) => void, display: boolean }) {
  const [innerFilters, setInnerFilters] = useState<Partial<Filters>>({})
  useEffect(() => onChange(innerFilters), [innerFilters, onChange])
  return (
    <BranchContainer style={{ display: display ? undefined : "none" }}>
      <Row>
        <Search width="15em" placeholder="Название скина" onChange={event => setInnerFilters({ ...innerFilters, name: event.target.value })} />
        <PriceFromTo from="0" to="0" onChange={data => setInnerFilters({ ...innerFilters, ...data })} />
        <RaritySelector onSelect={rarity => setInnerFilters({ ...innerFilters, rarity })} />
        <Button onClick={() => setInnerFilters({})}><em className="red-color">Сброс</em></Button>
      </Row>
    </BranchContainer>
  )
}

export default function Inventory() {
  useTranslation()
  const addNotify = useAddNotify()

  const user = useSelector(state => state.user)
  const [except, setExcept] = useState<number[]>([])
  const [exeptPrice, setExeptPrice] = useState<number>(0)
  const [filters, setFilters] = useState<Partial<Filters>>()
  const [displayFilters, setDisplayFilters] = useState(false)

  const { error, loading: inventoryLoading, payload: inventory, reload } = useCacheQuery(getUserInventory(user.id, "active", filters))

  function removeDrop({ id, item }: WeaponDropProps) {
    setExcept([...except, id])
    setExeptPrice(exeptPrice + item.price)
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
          .then(() => {
            reload()
            addNotify(1001, "success")
          })
      }
    })
  }

  return (
    <ProfileContext.Consumer>
      {({ loading: profileLoading, payload: profile }) => (
        <BranchSection>
          <BranchHeader title="Ваши предметы" desc={profileLoading ? <Skeleton width="10em" /> : "Всего " + ((profile?.items || 0) - except.length) + " предметов"}>
            <Row>
              <Button onClick={sellAllWeapons}>
                <span>Продать все предметы </span>
                <span className="green-color">{((inventory?.sum || 0) - exeptPrice)?.toPrice()}</span>
              </Button>
              <DisplayButton onChange={setDisplayFilters}>{displayFilters ? "Спрятать" : "Показать"} фильтры</DisplayButton>
            </Row>
          </BranchHeader>
          <CompactFilters onChange={setFilters} display={displayFilters} />
          <BranchContainer>
            {error && <Error code={inventory?.error} />}
            {inventoryLoading && <Loader />}
            {!inventoryLoading && inventory?.items?.data && (
              <div className="weapons-container">
                {inventory.items.data.map((drop, index) => !except.includes(drop.id) && (
                  <ProfileDrop {...drop} shouldRemoveDrop={removeDrop} key={"weapon_" + index} />
                ))}
              </div>
            )}
            {!inventoryLoading && (inventory?.items?.data?.length || 0) <= 0 && (
              <Empty>
                Как видино - ничего нету
              </Empty>
            )}
          </BranchContainer>
        </BranchSection>
      )}
    </ProfileContext.Consumer>
  )
}
