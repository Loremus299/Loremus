import { AppCtx } from "@/routes/page"
import { useContext, useEffect, useState } from "react"
import wifiIcon from "@/assets/wifi.png"
import btIcon from "@/assets/bt.png"

export default function BottomBar() {
  const appCtx = useContext(AppCtx)
  const [time, setTime] = useState(() => new Date())

  useEffect(() => {
    const intervalId = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(intervalId)
  }, [])

  return (
    <div className="fixed bottom-0 flex h-10 w-screen border-t-2 border-accent-foreground bg-purple-500 portrait:hidden">
      <div className="mr-3 ml-3 grid h-10 place-items-center">
        <p>
          Lorem<span className="text-purple-900">OS</span>
        </p>
      </div>
      {appCtx.openApps.map((item) => (
        <button
          key={item.icon}
          onClick={() => item.setIsHidden((prev) => !prev)}
          className="mr-2 grid size-10 place-items-center bg-purple-400"
        >
          <img src={item.icon} className="size-6" />
        </button>
      ))}
      <div className="mr-3 ml-auto flex h-10 place-items-center gap-3">
        <img src={btIcon} className="h-4" />
        <img src={wifiIcon} className="h-6" />
        {`${time.toDateString()} - ${time.getHours()}:${time.getMinutes()}:${time.getSeconds()}`}
      </div>
    </div>
  )
}
