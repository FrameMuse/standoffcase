/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { useEffect, useState } from "react";
import Weapon from "../../app/components/Standoff/Weapon";
import { randomInt } from "../../resources/utils/random";
import { CasePageState } from "./CasePage";

export default function CaseScrolling({ onScrollingEnd, scrollWeapons: scrollItems, currentDropIndex: winWeaponIndex }: CasePageState & { onScrollingEnd: () => void; }) {
  const [indent, setIndent] = useState<number | null>(null);
  const [innerRef, setInnerRef] = useState<HTMLElement | null>(null);

  function calcIndent(ref: HTMLElement) {
    const target = ref.children[winWeaponIndex] as HTMLElement; // winWeaponIndex is index of target to scroll to

    if (target) {
      const { offsetLeft, offsetWidth } = target;
      const halfWindowWidth = window.innerWidth / 2;
      const halfChildWidth = offsetWidth / 2;

      setIndent(offsetLeft - halfWindowWidth + offsetWidth - halfChildWidth);
    } else {
      if (process.env.NODE_ENV === "development") {
        console.error("lastChild is empty");
      }
    }
  }

  useEffect(() => {
    if (innerRef) {
      const calcIndentEvent = () => calcIndent(innerRef);
      calcIndentEvent();

      // Scroll
      // document.querySelector(".page-article")?.scrollIntoView({
      //   block: "start",
      //   behavior: "smooth"
      // })

      window.addEventListener("resize", calcIndentEvent);
      return () => {
        window.removeEventListener("resize", calcIndentEvent);
      };
    }
  }, [innerRef]);

  return (
    <div className="case-page-scroll">
      {scrollItems.map((weapons, key) => (
        <div className="case-page-scroll__section" style={{ "--weapon-scroll-x": indent ? indent + randomInt(-100, 100) + "px" : null } as any} key={"scroll_section" + key}>
          <div className="case-page-scroll__inner" ref={setInnerRef} onTransitionEnd={onScrollingEnd}>
            {weapons.map((weapon, index) => (
              <Weapon key={"scroll_weapon_" + weapon.id + index} {...weapon} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
