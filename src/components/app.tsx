import { useState, type ComponentProps, type ReactNode } from "react"
import { createPortal } from "react-dom"

type Props = ComponentProps<"button"> & {
  icon: string
  parentId: string
  node: ReactNode
}

export default function App({ icon, parentId, node, ...props }: Props) {
  const [open, setOpen] = useState(false)

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="grid size-20 place-items-center overflow-hidden"
      >
        <img src={icon} className="size-13" />
        {props.children}
      </button>
      {open && createPortal(node, document.getElementById(parentId)!)}
    </>
  )
}
