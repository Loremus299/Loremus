import monsterData from "@/data/monster.json"
import monsterIcon from "@/assets/monster.png"
import { useState } from "react"
import { cn } from "cn"

export default function Page() {
  const [currentDrink, setCurrentDrink] = useState(0)

  return (
    <div className="h-screen w-screen overflow-y-scroll bg-pink-100">
      <div className="flex border-b-2 border-accent-foreground bg-accent p-4">
        <img src={monsterIcon} className="size-26" />
        <div>
          <h1 className="text-6xl font-bold tracking-tighter">Monster</h1>
          <p>The gay juice :3</p>
        </div>
      </div>
      <main className="grid grid-cols-2">
        <div className="p-4">
          <h2 className="text-xl tracking-tight">Vending Machine</h2>
          <p className="text-xs">Pick your drink.</p>
          <div className="mt-4 flex flex-wrap justify-between gap-4 border-2 border-accent-foreground bg-pink-300 p-4">
            {monsterData.map((item, index) => (
              <button
                key={index}
                className={cn(
                  "grid size-30 place-items-center",
                  currentDrink === index
                    ? "bg-pink-400/50"
                    : "border-2 border-accent-foreground"
                )}
                onClick={() => setCurrentDrink(index)}
              >
                <img src={item.image} className="h-20" />
              </button>
            ))}
          </div>
        </div>
        <div className="p-4">
          <h2 className="text-xl tracking-tight">Product Details.</h2>
          <p className="text-xs">Your receipt is here.</p>
          <div className="mt-4 border-2 border-accent-foreground bg-accent">
            <div className="border-b-2 border-accent-foreground p-2 text-center">
              <h1 className="text-ce text-xl tracking-tighter">Loremus Co.</h1>
              <p className="text-sm">Come Back Soon, come back gayer :3</p>
            </div>
            <div className="border-b-2 border-accent-foreground p-2">
              <h2 className="tracking-tighter">Products.</h2>
              <div className="mt-2 flex">
                <img
                  src={monsterData[currentDrink].image}
                  className="w-1/6 p-4"
                />
                <div>
                  <p className="mt-7 text-xl font-semibold tracking-tighter">
                    {monsterData[currentDrink].name}
                  </p>
                  <p>{monsterData[currentDrink].review}</p>
                </div>
              </div>
            </div>
            <div className="p-2">
              <h3>Total</h3>
              <div className="grid grid-cols-2">
                <div>
                  <p>Personal Rating</p>
                  <p>GST (Gay Service Tax)</p>
                  <p className="mt-2 border-t-2 border-accent-foreground">
                    To Pay (You owe me!)
                  </p>
                </div>
                <div>
                  <p>
                    {currentDrink} / {monsterData.length}
                  </p>
                  <p>+ $ 12</p>
                  <p className="mt-2 border-t-2 border-accent-foreground">
                    = {(currentDrink + 1) * 12 + 50} Boykisses
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
