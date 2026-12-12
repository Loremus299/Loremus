/* eslint-disable react-hooks/set-state-in-effect */
import { WindowManager } from "@/components/window"
import AppSystem from "@/components/app-system"
import bitmap from "@/assets/bitmap.png"
import monsterIcon from "@/assets/monster.png"
import {
  createContext,
  useLayoutEffect,
  useState,
  type Dispatch,
  type SetStateAction,
} from "react"
import MonsterWindow from "./monsterWindow"
import userIcon from "@/assets/user.png"
import BottomBar from "@/components/btm-bar"
import UserWindow from "./userWindow"

type OpenApp = {
  name: string
  icon: string
  setIsHidden: Dispatch<SetStateAction<boolean>>
}
export const AppCtx = createContext<{
  openApps: OpenApp[]
  setOpenApps: Dispatch<SetStateAction<OpenApp[]>>
}>({ openApps: [], setOpenApps: () => {} })

export default function Page() {
  const [size, setSize] = useState({ h: 0, w: 0, x: 0, y: 0 })
  const [openApps, setOpenApps] = useState<OpenApp[]>([])
  useLayoutEffect(() => {
    const h = window.innerHeight * 0.5
    const w = Math.min(window.innerWidth * 0.75, h * (16 / 9))
    const x = (window.innerWidth - w) / 2
    const y = (window.innerHeight - h) / 2

    setSize({ x, y, w, h })
  }, [setSize])

  return (
    <AppCtx.Provider value={{ openApps, setOpenApps }}>
      <img
        src={bitmap}
        alt="wallpaper"
        className="pointer-events-none fixed top-0 h-screen w-screen object-cover"
      />
      <BottomBar />
      <WindowManager
        className="h-screen w-screen overflow-hidden p-4"
        id="window-manager"
      >
        <AppSystem
          defaultHeight={size.h}
          defaultWidth={size.w}
          defaultX={size.x}
          defaultY={size.y}
          name="User"
          appPosition=""
          icon={userIcon}
          iconURL={userIcon}
        >
          <UserWindow />
        </AppSystem>
        <AppSystem
          defaultHeight={size.h}
          defaultWidth={size.w}
          defaultX={size.x}
          defaultY={size.y}
          name="Monster"
          appPosition="top-24"
          icon={monsterIcon}
          iconURL={monsterIcon}
        >
          <MonsterWindow />
        </AppSystem>
      </WindowManager>
    </AppCtx.Provider>
  )
}
