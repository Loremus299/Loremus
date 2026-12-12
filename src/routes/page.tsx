/* eslint-disable react-hooks/set-state-in-effect */
import { WindowManager } from "@/components/window"
import AppSystem from "@/components/app-system"
import bitmap from "@/assets/bitmap.png"
import monsterIcon from "@/assets/monster.png"
import { useLayoutEffect, useState } from "react"
import MonsterWindow from "./monsterWindow"

export default function Page() {
  const [size, setSize] = useState({ h: 0, w: 0, x: 0, y: 0 })
  useLayoutEffect(() => {
    const h = window.innerHeight * 0.5
    const w = Math.min(window.innerWidth * 0.75, h * (16 / 9))
    const x = (window.innerWidth - w) / 2
    const y = (window.innerHeight - h) / 2

    setSize({ x, y, w, h })
  }, [setSize])

  return (
    <>
      <img
        src={bitmap}
        alt="wallpaper"
        className="pointer-events-none fixed top-0 h-screen w-screen object-cover"
      />
      <WindowManager className="h-screen w-screen p-4" id="window-manager">
        <AppSystem
          defaultHeight={size.h}
          defaultWidth={size.w}
          defaultX={size.x}
          defaultY={size.y}
          name="Monster"
          icon={monsterIcon}
          iconURL={monsterIcon}
        >
          <MonsterWindow />
        </AppSystem>
      </WindowManager>
    </>
  )
}
