import { useState, type ComponentProps } from "react"
import { Button } from "./ui/button"
import { Window } from "./window"

type Props = ComponentProps<typeof Window> & { name: string; icon: string }

export default function AppSystem({ name, icon, ...props }: Props) {
  const [windowOpen, setWindowOpen] = useState(false)

  return (
    <>
      <Button
        className="pointer-events-auto grid size-18 place-items-center"
        variant={"ghost"}
        onClick={() => setWindowOpen(true)}
      >
        {icon && <img src={icon} className="size-12" />}
        {name}
      </Button>
      {windowOpen && (
        <Window {...props} onClose={() => setWindowOpen(false)} border={true}>
          {props.children}
        </Window>
      )}
    </>
  )
}
