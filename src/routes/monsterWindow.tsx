import monsterData from "@/data/monster.json"

export default function MonsterWindow() {
  return (
    <div className="pointer-events-auto h-full w-full overflow-scroll bg-accent p-2">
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
  )
}
