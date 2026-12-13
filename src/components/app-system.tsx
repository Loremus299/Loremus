/* eslint-disable react-hooks/set-state-in-effect */
import {
  useContext,
  useLayoutEffect,
  useState,
  type ComponentProps,
} from "react"
import { Button } from "./ui/button"
import { Window } from "./window"
import { useNavigate } from "react-router"
import { cn } from "cn"
import { AppCtx } from "@/routes/page"

type Props = ComponentProps<typeof Window> & {
  name: string
  icon: string
  appPosition: string
}

export default function AppSystem({
  name,
  icon,
  appPosition,
  ...props
}: Props) {
  const [windowOpen, setWindowOpen] = useState(false)
  const [isPortrait, setIsPortrait] = useState(false)
  const [isHidden, setIsHidden] = useState(false)
  const appCtx = useContext(AppCtx)

  const navigate = useNavigate()
  useLayoutEffect(
    () => setIsPortrait(window.innerHeight > window.innerWidth),
    []
  )

  return (
    <>
      <Button
        className={cn(
          "pointer-events-auto absolute grid size-18 place-items-center",
          appPosition
        )}
        variant={"ghost"}
        onClick={() => {
          if (isPortrait) {
            navigate(`/${name.toLowerCase()}`)
            return
          }
          setIsHidden(false)
          if (!windowOpen)
            appCtx.setOpenApps((prev) => [
              ...prev,
              { name, icon: props.iconURL!, setIsHidden },
            ])
          setWindowOpen(true)
        }}
      >
        {icon && <img src={icon} className="size-12" />}
        {name}
      </Button>
      {windowOpen && (
        <Window
          {...props}
          onClose={() => {
            setWindowOpen(false)
            appCtx.setOpenApps((prev) => prev.filter((a) => a.name !== name))
          }}
          onMinimize={() => setIsHidden(true)}
          onFullScreen={() => navigate(`/${name.toLowerCase()}`)}
          border={true}
          className={cn(
            "drop-shadow-md/100 drop-shadow-purple-900",
            isHidden ? "hidden" : ""
          )}
        >
          {props.children}
        </Window>
      )}
    </>
  )
}
