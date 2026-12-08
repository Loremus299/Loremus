import { cn } from "cn"
import { useRef, useState, type ComponentProps, type PointerEvent } from "react"
import { Button } from "./ui/button"
import { ChevronDown, Square, X } from "lucide-react"

export function WindowManager(props: ComponentProps<"main">) {
  return (
    <main
      className={cn(props.className, "pointer-events-none absolute")}
      id={props.id}
    >
      {props.children}
    </main>
  )
}

type Props = {
  defaultWidth: number
  defaultHeight: number
  defaultX: number
  defaultY: number
  border?: boolean
  iconURL?: string
  onClose?: () => void
  onMinimize?: () => void
  onFullScreen?: () => void
} & ComponentProps<"div">

export function Window({
  defaultWidth,
  defaultHeight,
  defaultX,
  defaultY,
  border = false,
  iconURL,
  onClose = () => {},
  onMinimize = () => {},
  onFullScreen = () => {},
  ...props
}: Props) {
  const [pos, setPos] = useState({ x: defaultX, y: defaultY })
  const [size, setSize] = useState({ w: defaultWidth, h: defaultHeight })
  const grab = useRef({ x: 0, y: 0 })
  const start = useRef({ x: 0, y: 0, w: 0, h: 0 })

  function onPointerDown(e: PointerEvent<HTMLDivElement>) {
    if (e.target !== e.currentTarget) return
    e.currentTarget.setPointerCapture(e.pointerId)
    grab.current = { x: e.clientX - pos.x, y: e.clientY - pos.y }
  }

  function onPointerMove(e: PointerEvent<HTMLDivElement>) {
    if (!e.currentTarget.hasPointerCapture(e.pointerId)) return
    setPos({ x: e.clientX - grab.current.x, y: e.clientY - grab.current.y })
  }

  function onResizeDown(e: PointerEvent<HTMLDivElement>) {
    e.currentTarget.setPointerCapture(e.pointerId)
    start.current = { x: e.clientX, y: e.clientY, w: size.w, h: size.h }
  }

  function onResizeMove(e: PointerEvent<HTMLDivElement>) {
    if (!e.currentTarget.hasPointerCapture(e.pointerId)) return
    setSize({
      w: Math.max(160, start.current.w + e.clientX - start.current.x),
      h: Math.max(80, start.current.h + e.clientY - start.current.y),
    })
  }

  return (
    <div
      className={cn(props.className, "relative")}
      style={{
        width: size.w,
        height: size.h,
        transform: `translate(${pos.x}px, ${pos.y}px)`,
      }}
    >
      <div
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        className={cn(
          "pointer-events-auto flex h-7 cursor-grab items-center justify-between gap-1 bg-accent-foreground pr-1 pl-1 active:cursor-grabbing"
        )}
      >
        {iconURL && <img className="h-4" src={iconURL} />}
        <div>
          <Button
            size={"icon-xs"}
            variant={"default"}
            className={"hover:text-emerald-500"}
            onClick={onFullScreen}
          >
            <Square size={4} />
          </Button>
          <Button
            size={"icon-xs"}
            variant={"default"}
            className={"hover:text-amber-500"}
            onClick={onMinimize}
          >
            <ChevronDown size={4} />
          </Button>
          <Button
            size={"icon-xs"}
            variant={"default"}
            className={"hover:text-red-500"}
            onClick={onClose}
          >
            <X size={4} />
          </Button>
        </div>
      </div>
      <div
        style={{ width: size.w, height: size.h }}
        className={border ? "border-3 border-t-0 border-accent-foreground" : ""}
      >
        {props.children}
        <div
          onPointerDown={onResizeDown}
          onPointerMove={onResizeMove}
          className="pointer-events-auto fixed right-0 -bottom-7 h-3 w-3 cursor-se-resize"
        />
      </div>
    </div>
  )
}
