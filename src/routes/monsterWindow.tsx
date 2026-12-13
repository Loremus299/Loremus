import monsterData from "@/data/monster.json"
import monsterIcon from "@/assets/monster.png"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"

export default function MonsterWindow() {
  return (
    <div className="pointer-events-auto h-full w-full overflow-scroll bg-accent">
      <div className="mb-4 flex gap-4 border-b-2 border-accent-foreground bg-purple-200 pl-2 text-sm">
        <Tooltip>
          <TooltipTrigger>File</TooltipTrigger>
          <TooltipContent>Sorted by rating.</TooltipContent>
        </Tooltip>
        <Tooltip>
          <TooltipTrigger>View</TooltipTrigger>
          <TooltipContent>/monster dedicated page.</TooltipContent>
        </Tooltip>
        <Tooltip>
          <TooltipTrigger>Help</TooltipTrigger>
          <TooltipContent>Fullscreen for reviews.</TooltipContent>
        </Tooltip>
      </div>
      <div className="flex gap-2 border-b-2 border-accent-foreground pb-4">
        <img src={monsterIcon} className="size-24" />
        <div>
          <h3 className="text-5xl font-bold tracking-tight">Monster</h3>
          <p className="text-sm">All monster flavors I've had + ranked ♥︎</p>
        </div>
      </div>
      <div className="flex flex-wrap justify-center gap-2 p-2">
        {monsterData.map((item, index) => (
          <div
            key={index}
            className="grid max-w-40 place-items-center gap-2 border-2 border-accent-foreground text-wrap"
          >
            <img src={item.image} className="max-h-30 p-2" />
            <p className="border-t-2 border-accent-foreground bg-purple-300 p-2 text-xs">
              {item.name}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}
