/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { useEffect, useState } from 'react';
import { classWithModifiers } from '../../../resources/utils';
import { ComplicatedString } from '../../../resources/interfaces/Class';
// SCSS
import '../../../assets/scss/components/selector.scss'

export type SelectorOptions = ComplicatedString[]
export type OnSelectOption = ComplicatedString | SelectorChildren

export interface SelectorChildren {
  children: any
  [other: string]: any
}

export interface SelectorBasicProps {
  className?: string
  options?: SelectorOptions
  children?: Array<JSX.Element>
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
  const [choice, Choose] = useState(props.defaultOption || 0);
  const options = props.children ? props.children.map(child => child.props) : props.options

  useEffect(() => {
    if (options && props.onSelect) {
      const option = options[choice];
      props.onSelect(option, choice);
    }
  }, [choice, options, props.onSelect]);

  return (
    <div className={props.className ? "selector " + props.className : "selector"}>
      {options && options.map((option, index) => (
        <div
          className={classWithModifiers("selector__option", choice === index ? ["active"] : [])}
          onClick={() => Choose(index)}
          key={"option_" + index}
        >
          <span className="selector__text">{props.children ? option.children : option.toString()}</span>
        </div>
      ))}
    </div>
  );
}

export default Selector
