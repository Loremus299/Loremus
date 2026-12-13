import { AppCtx } from "@/routes/page"
import { useContext } from "react"

export default function BottomBar() {
  const appCtx = useContext(AppCtx)

  return (
    <div className="fixed bottom-0 flex h-10 w-screen border-t-2 border-accent-foreground bg-purple-500">
      {appCtx.openApps.map((item) => (
        <button
          key={item.icon}
          onClick={() => item.setIsHidden((prev) => !prev)}
          className="grid size-10 place-items-center"
        >
          <img src={item.icon} className="size-4" />
        </button>
      ))}
    </div>
  )
}
