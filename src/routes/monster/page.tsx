/* eslint-disable react-hooks/set-state-in-effect */
import monsterData from "@/data/monster.json"
import monsterIcon from "@/assets/monster.png"
import { useEffect, useRef, useState } from "react"
import { cn } from "cn"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import { useNavigate } from "react-router"
import kaching from "@/assets/purchase.wav"
import wooosh from "@/assets/drink.wav"

export default function Page() {
  const [currentDrink, setCurrentDrink] = useState(0)
  const navigate = useNavigate()
  const [orderedDrink, setOrderedDrink] = useState(false)
  const audioRef = useRef<HTMLAudioElement>(null)

  useEffect(() => {
    setOrderedDrink(false)
    audioRef.current!.pause()
    audioRef.current!.currentTime = 0
  }, [currentDrink])

  return (
    <div className="monster-bg h-screen w-screen overflow-y-scroll bg-pink-100">
      <div className="flex border-b-2 border-accent-foreground bg-accent p-4">
        <img src={monsterIcon} className="size-20" />
        <div>
          <h1 className="text-4xl font-bold tracking-tighter">Monster</h1>
          <p>People who purchased also purchased Blahaj :3</p>
        </div>
        <div className="ml-auto portrait:hidden">
          <Button className="bg-pink-400" onClick={() => navigate("/")}>
            <ArrowLeft /> Desktop
          </Button>
        </div>
      </div>
      <main className="grid grid-cols-10 portrait:grid-cols-1">
        <div className="col-span-6 p-4">
          <div className="rounded-2xl bg-neutral-950 p-4 text-center text-accent">
            <h2 className="text-xl tracking-tight">Vending Machine</h2>
            <p className="text-xs">Pick your drink.</p>
            <div className="mt-4 grid gap-2 rounded-xl border-accent-foreground bg-pink-400 p-4 portrait:grid-cols-2 landscape:grid-cols-2">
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
              <Button
                className="portrait:w-full"
                onClick={async () => {
                  setOrderedDrink(true)
                  const audio = document.createElement("audio")
                  audio.src = kaching
                  await audio.play()
                }}
              >
                Order now
              </Button>
              <div className="grid h-6.5 w-full place-items-center rounded-xl bg-neutral-900 text-xs text-muted-foreground outline-1 outline-pink-100 portrait:hidden">
                click on receipt's drink after ordering :3
              </div>
            </div>
          </div>
        </div>
        <div className="col-span-4 p-4">
          <div className="receipt-wrap sticky top-4">
            <div className="receipt border-2 border-b-0 border-accent-foreground bg-accent">
              <div className="border-b-2 border-dashed border-accent-foreground p-2 text-center">
                <h1 className="text-ce text-xl tracking-tighter">
                  Loremus Co.
                </h1>
                <p className="text-sm">Come Back Soon, come back gayer :3</p>
              </div>
              <div className="border-b-2 border-dashed border-accent-foreground p-2">
                <h2 className="tracking-tighter">Products.</h2>
                <div className="mt-2 grid">
                  <img
                    key={currentDrink}
                    src={monsterData[currentDrink].image}
                    className="w-1/5 pt-4 pl-8 duration-600"
                    onClick={async (t) => {
                      if (orderedDrink) {
                        t.currentTarget.style.rotate = "45deg"
                        audioRef.current!.play()
                      }
                    }}
                  />
                  <audio
                    className="hidden"
                    src={wooosh}
                    loop={true}
                    ref={audioRef}
                  />
                  <div>
                    <p className="mt-7 text-xl font-semibold tracking-tighter">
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
                      To Pay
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
