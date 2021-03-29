/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

// SCSS
import { useLayoutEffect, useState } from "react"
// STAFF
import "../../../assets/scss/components/hint.scss"
import { classWithModifiers } from "../../../resources/utils"
import { debounce } from "../../../resources/utils/snippets"

interface HintProps {
  x?: string
  y?: string
  right?: boolean
  bottom?: boolean
  children: any
}

function useWindowSize() {
  const [size, setSize] = useState([0, 0]);
  useLayoutEffect(() => {
    function updateSize() {
      setSize([window.innerWidth, window.innerHeight]);
    }
    window.addEventListener('resize', updateSize);
    updateSize();
    return () => window.removeEventListener('resize', updateSize);
  }, []);
  return size;
}

export default function Hint({ x, y, right, bottom, children }: HintProps) {
  const [position, setPosition] = useState<{ left?: number }>({})
  const [hintRef, setHintRef] = useState<HTMLDivElement | null>(null)
  const state = useWindowSize()
  const style = {
    ...position,
    "--hint-x": x,
    "--hint-y": y,
    "--hint-bottom": bottom ? -1 : 1,
  }
  useLayoutEffect(() => {
    function getNewPostion() {
      if (hintRef) {
        const rects = hintRef.getBoundingClientRect()
        const offset = rects.right - (position.left || 0) + 12 // 12 for scrollbar

        if (offset > window.innerWidth) {
          setPosition({
            left: window.innerWidth - offset
          })
          console.log('====================================');
          console.log("pos", window.innerWidth - offset, rects, hintRef);
          console.log('====================================');
        } else {
          setPosition({})
          console.log("nopos", window.innerWidth - offset, rects, hintRef);
        }
      }
    }

    getNewPostion()

    // const event = () => setTimeout(() => getNewPostion(), 0)

    // window.addEventListener("resize", event)
    // return () => {
    //   window.removeEventListener("resize", event)
    // }
  }, [hintRef, state])
  return (
    <div className={classWithModifiers("hint", [right && "right"])} style={style} ref={setHintRef}>
      <div className="hint__field">
        <div className="hint__content">{children}</div>
      </div>
    </div>
  )
}
