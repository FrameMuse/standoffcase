/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { useEffect, useState } from 'react';
import { classAssign, classWithModifiers } from '../../../resources/utils';
import { ComplicatedString } from '../../../resources/interfaces/Class';
import If from './If';
// SCSS
import '../../../assets/scss/components/selector.scss'
// SVG
import { ReactComponent as SVGChevron } from "../../../assets/svg/chevron-left.svg"

export type SelectorType = "radio" | "list"
export type SelectorOptions = ComplicatedString[]
export type OnSelectOption = ComplicatedString | SelectorChildren

export interface SelectorChildren {
  children: any
  [other: string]: any
}

export interface SelectorBasicProps {
  type?: SelectorType
  nulish?: boolean
  minWidth?: string
  options?: SelectorOptions
  children?: Array<JSX.Element>
  className?: string
  defaultOption?: number
  onSelect?: (option: OnSelectOption, index: number) => void | undefined
}

interface SelectorChildrenProps extends SelectorBasicProps {
  children: Array<JSX.Element>
}

interface SelectorOptionsProps extends SelectorBasicProps {
  options: SelectorOptions
}

function Selector(props: SelectorChildrenProps | SelectorOptionsProps) {
  const [displayMenu, setDisplayMenu] = useState(false)
  const [choice, setChoice] = useState(props.defaultOption || 0);
  const options = props.children ? props.children.map(child => child.props) : props.options
  const chosenOption = options && options[choice];
  const modifiers: Array<string | undefined> = []

  modifiers.push(props.type)

  function Choose(value: number) {
    setChoice(value);

    (async () => {
      if (props.onSelect && options) {
        props.onSelect(options[value], value);
      }
    })()
  }

  // useEffect(() => {

  // }, [])

  return (
    <div className={classAssign(["selector", props.className])}>
      {modifiers.includes("list") && (
        <div className="selector__current" style={{ minWidth: props.minWidth }} onClick={() => setDisplayMenu(!displayMenu)}>
          <span className="selector__text">{chosenOption.children || chosenOption.toString()}</span>
          <div className="selector__icon">
            <SVGChevron className={classWithModifiers("svg-chevron", [displayMenu ? "up" : "down"])} />
          </div>
        </div>
      )}
      <If state={displayMenu || !modifiers.includes("list")}>
        <div className={classWithModifiers("selector__menu", modifiers)}>
          {options && options.map((option, index) => (
            <div
              className={classWithModifiers("selector__option", [choice === index ? "active" : ""])}
              onClick={() => Choose(index)}
              key={"option_" + index}
            >
              <span className="selector__text">{option.children || option.toString()}</span>
            </div>
          ))}
        </div>
      </If>
    </div>
  );
}

export function Option({ children }: any) {
  return children
}

export default Selector
