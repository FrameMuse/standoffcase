/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

// Images
import { ReactComponent as SVGArrow } from "assets/svg/arrow.svg";
// STAFF
import { Component as ReactComponent, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { WeaponDropProps } from 'resources/interfaces/weapon'
import { classWithModifiers } from 'resources/utils'
import { Article } from '../formatting/article'
import Button from '../UI/Button'
import ButtonTool from '../UI/ButtonTool'
import BrowserHistory from "resources/stores/BrowserHistory";
import useTranslation from "resources/hooks/useTranslation";
import Standoff from "app/controllers/Standoff";

namespace Game {
  export type status = "waiting" | "running" | "finished"
  interface state {
    status: status
  }
  export abstract class Component<P = {}, S extends state = state, SS = {}> extends ReactComponent<P, S, SS> {
    // Actions
    abstract wait(): void
    abstract run(): void
    abstract finish(): void
    // Renders
    abstract render(): any
  }

  interface FinalProps {
    drops: WeaponDropProps[]
    onSellDrop(id: number): void
    onExit(): void
  }

  export function Final(props: FinalProps) {
    const final = useTranslation(trans => trans.game.final)
    const totalPrice = props.drops.reduce((result, drop) => result + drop.item.price, 0)
    function sellAllDrops() {
      Standoff
        .sell(props.drops.map(drop => drop.id))
        .then(() => props.onExit())
    }
    return (
      <div className="game-final">
        <Article title={final.article?.title} type="center">
          {final.article?.desc}
        </Article>
        <FinalDropsContainer {...props} />
        <div className="game-final__bottom">
          <div className="game-final-info">
            <div className="game-final-info__circle">
              <div className="game-final-info__icon">!</div>
            </div>
            <div className="game-final-info__text">{final.text} <Link to="/profile">{final.link}</Link></div>
          </div>
          <div className="game-final-info__buttons">
            <ButtonTool padding="1.5em 3.5em" keyPress={["а", "f", "Enter"]} onClick={props.onExit}>{final.buttons?.again}</ButtonTool>
            {props.drops.length > 1 && (
              <Button padding="1.5em 3.5em" color="yellow" onClick={sellAllDrops}>{final.buttons?.sellAllFor} {totalPrice.toPrice()}</Button>
            )}
          </div>
        </div>
      </div>
    )
  }

  export function FinalDropsContainer({ drops, onSellDrop }: FinalProps) {
    const final = useTranslation(trans => trans.game.final)

    const dispatch = useDispatch()
    const contracts = useSelector(state => state.contracts)

    const [activeDrop, setActiveDrop] = useState(drops[0])
    const activeDropIndex = drops.indexOf(activeDrop)

    function nextDrop() {
      return setActiveDrop(drops[activeDropIndex + 1])
    }

    function prevDrop() {
      return setActiveDrop(drops[activeDropIndex - 1])
    }

    function goToContract() {
      BrowserHistory.push("/contract")
    }

    function addToContract() {
      dispatch({
        type: "CONTRACT/ADD",
        payload: [activeDrop]
      })
    }

    return (
      <div className={classWithModifiers("game-final-drop", [activeDrop.item.class_name.toLowerCase()])}>
        <div className="game-final-drop__container">

          <div className="game-final-drop__inner">
            <div className="game-final-drop__scroll" style={{ "--drop-scroll-index": activeDropIndex }}>
              1
              {/* {drops.map((activeDrop, index) => (
                <div className={classWithModifiers("game-final-drop__drop", [hidden ? "hidden" : null, weapon.class_name?.toLowerCase()])}>
                  <div className="game-final-drop__triangles">
                    {[...Array(getRarityIndex(weapon.class_name))].map((_, index) => (
                      <TriangleSVG key={"TriangleSVG_" + index} />
                    ))}
                  </div>
                  <div className="game-final-drop__name">{weapon.name} {weapon.subname}</div>
                  <div className="game-final-drop__skin">
                    <TriangleSVG />
                    <img src={image} alt="skin image" className="game-final-drop__image" />
                  </div>
                </div>
              ))} */}

            </div>
            <div className="game-final-drop__buttons">
              <Button className="game-final-drop__button" onClick={() => onSellDrop(activeDrop.id)}>{final.buttons?.sellFor} {activeDrop.item.price.toPrice()}</Button>
              <Button className="game-final-drop__button" onClick={contracts.includes(activeDrop) ? goToContract : addToContract}>
                {contracts.includes(activeDrop) ? final.buttons?.inContracts : final.buttons?.addToContract}
              </Button>
            </div>
          </div>

          {activeDropIndex > 0 && (
            <div className="game-final-arrow game-final-arrow--left" onClick={prevDrop}>
              <div className="game-final-arrow__icon">
                <SVGArrow />
              </div>
            </div>
          )}
          {activeDropIndex < (drops.length - 1) && (
            <div className="game-final-arrow game-final-arrow--right" onClick={nextDrop}>
              <div className="game-final-arrow__icon">
                <SVGArrow />
              </div>
            </div>
          )}
        </div>

      </div>
    )
  }
}

export default Game
