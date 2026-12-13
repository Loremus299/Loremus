import monsterData from "@/data/monster.json"
import monsterIcon from "@/assets/monster.png"
import { useState } from "react"
import { cn } from "cn"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import { useNavigate } from "react-router"

export default function Page() {
  const [currentDrink, setCurrentDrink] = useState(0)
  const navigate = useNavigate()

  return (
    <div className="h-screen w-screen overflow-y-scroll bg-pink-100">
      <div className="flex border-b-2 border-accent-foreground bg-accent p-4">
        <img src={monsterIcon} className="size-20" />
        <div>
          <h1 className="text-4xl font-bold tracking-tighter">Monster</h1>
          <p>People who purchased also purchased Blahaj :3</p>
        </div>
        <div className="ml-auto">
          <Button className="bg-pink-400" onClick={() => navigate("/")}>
            <ArrowLeft /> Desktop
          </Button>
        </div>
      </div>
      <main className="grid grid-cols-2 portrait:grid-cols-1">
        <div className="p-4">
          <div className="rounded-2xl bg-neutral-950 p-4 text-center text-accent">
            <h2 className="text-xl tracking-tight">Vending Machine</h2>
            <p className="text-xs">Pick your drink.</p>
            <div className="mt-4 grid gap-2 rounded-xl border-accent-foreground bg-pink-400 p-4 portrait:grid-cols-2 landscape:grid-cols-4">
              {monsterData.map((item, index) => (
                <button
                  key={index}
                  className={cn(
                    "grid place-items-center bg-pink-100/25 p-4",
                    currentDrink === index
                      ? "bg-pink-100/50 outline-2 outline-pink-200"
                      : "bg-pink-100/25"
                  )}
                  onClick={() => setCurrentDrink(index)}
                >
                  <img src={item.image} className="h-30" />
                </button>
              ))}
            </div>
            <div className="mt-4 flex w-full gap-4 portrait:grid">
              <Button className="portrait:w-full">Order now</Button>
              <div className="grid h-6.5 w-full place-items-center rounded-xl bg-neutral-900 text-xs text-muted-foreground outline-1 outline-pink-100 portrait:hidden">
                click on receipt's drink after ordering :3
              </div>
            </div>
          </div>
        </div>
        <div className="p-4">
          <div className="receipt-wrap">
            <div className="receipt mt-4 border-2 border-b-0 border-accent-foreground bg-accent">
              <div className="border-b-2 border-dashed border-accent-foreground p-2 text-center">
                <h1 className="text-ce text-xl tracking-tighter">
                  Loremus Co.
                </h1>
                <p className="text-sm">Come Back Soon, come back gayer :3</p>
              </div>
              <div className="border-b-2 border-dashed border-accent-foreground p-2">
                <h2 className="tracking-tighter">Products.</h2>
                <div className="mt-2 flex portrait:grid">
                  <img
                    src={monsterData[currentDrink].image}
                    className="w-1/6 p-4"
                  />
                  <div>
                    <p className="text-xl font-semibold tracking-tighter landscape:mt-7">
                      {monsterData[currentDrink].name}
                    </p>
                    <p className="text-sm">
                      {monsterData[currentDrink].review}
                    </p>
                  </div>
                </div>
              </div>
              <div className="p-2">
                <h3>Total</h3>
                <div className="grid grid-cols-2">
                  <div>
                    <p>Rating</p>
                    <p>Gay Tax</p>
                    <p className="mt-2 border-t-2 border-accent-foreground">
                      To Pay (You owe me!)
                    </p>
                  </div>
                  <div>
                    <p>
                      {monsterData.length - currentDrink} / {monsterData.length}
                    </p>
                    <p>+ $ 12</p>
                    <p className="mt-2 border-t-2 border-accent-foreground">
                      = {(monsterData.length - currentDrink) * 12 + 50}{" "}
                      Boykisses
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
