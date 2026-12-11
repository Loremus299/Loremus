/* eslint-disable react-hooks/set-state-in-effect */
import { WindowManager } from "@/components/window"
import AppSystem from "@/components/app-system"
import bitmap from "@/assets/bitmap.png"
import monsterIcon from "@/assets/monster.png"
import monsterData from "@/data/monster.json"
import { useLayoutEffect, useState } from "react"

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
          <div className="pointer-events-auto h-full w-full overflow-scroll bg-red-200 p-2">
            <h3 className="text-xl tracking-tight">Monster</h3>
            <p className="text-sm">All monster flavors I've had + ranked.</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {monsterData.map((item, index) => (
                <div
                  key={index}
                  className="grid max-w-40 place-items-center gap-2 border-2 border-accent-foreground text-wrap"
                >
                  <img src={item.image} className="max-h-30 p-2" />
                  <p className="border-t-2 border-accent-foreground bg-red-300 p-2 text-xs">
                    {item.name}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </AppSystem>
      </WindowManager>
    </>
  )
}
