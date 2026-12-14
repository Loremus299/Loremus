import githubIcon from "@/assets/socials/github.png"
import codebergIcon from "@/assets/socials/codeberg.png"
import gayIcon from "@/assets/socials/gay.png"
import itchIcon from "@/assets/socials/itch.png"
import bskyIcon from "@/assets/socials/bsky.png"
import aiIcon from "@/assets/ai.png"
import write from "@/assets/pen.wav"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { useRef } from "react"
import { InfoIcon } from "lucide-react"

export default function Page() {
  const audioRef = useRef<HTMLAudioElement>(null)

  return (
    <div className="user-bg grid min-h-screen w-screen place-items-center">
      <audio className="hidden" ref={audioRef} src={write} loop={true} />
      <main
        className="grid max-w-xl gap-3 border-2 border-blue-900 bg-yellow-50 p-4 text-blue-700 xl:w-xl portrait:m-4 landscape:m-8"
        onClick={() => audioRef.current!.play()}
        onMouseEnter={() => audioRef.current!.play()}
        onMouseLeave={() => audioRef.current!.pause()}
      >
        <h1 className="text-2xl font-bold tracking-tighter">Loremus</h1>
        <p>
          My little place on the internet ;3 I like to make art, video games,
          web design and development stuff. I hope you enjoy it :3
        </p>
        <div className="mt-2 flex flex-wrap gap-4">
          <Tooltip>
            <TooltipTrigger>
              <a href="https://git.gay/Loremus" target="_blank">
                <img src={gayIcon} className="size-8" />
              </a>
            </TooltipTrigger>
            <TooltipContent>git.gay</TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger>
              <a href="https://codeberg.org/Loremus" target="_blank">
                <img src={codebergIcon} className="size-8" />
              </a>
            </TooltipTrigger>
            <TooltipContent>Codeberg</TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger>
              <a href="https://github.com/Loremus299" target="_blank">
                <img src={githubIcon} className="size-8" />
              </a>
            </TooltipTrigger>
            <TooltipContent>Github</TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger>
              <a href="https://loremus.itch.io/" target="_blank">
                <img src={itchIcon} className="size-8" />
              </a>
            </TooltipTrigger>
            <TooltipContent>Itch.io</TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger>
              <a
                href="https://bsky.app/profile/lorem-us.bsky.social"
                target="_blank"
              >
                <img src={bskyIcon} className="size-8" />
              </a>
            </TooltipTrigger>
            <TooltipContent>Bluesky</TooltipContent>
          </Tooltip>
        </div>
        <div className="grid gap-4">
          <div>
            <p>1. Pixel Art - Pixelorama</p>
            <p>2. Wallpaper - Inkscape</p>
            <p>3. Tech stack - React, Vite, Shadcn, Tailwind, Typescript</p>
          </div>
          <div className="grid gap-2">
            <p className="font-bold">Music</p>
            <p>
              Cash Register Purchase by Zott820 --
              https://freesound.org/s/209578/ -- License: Creative Commons 0
              Cash Register Fake.wav by CapsLok --
              https://freesound.org/s/184438/ -- License: Creative Commons 0
            </p>
            <p>
              Pouring a fizzy drink.wav by craigglenday --
              https://freesound.org/s/517176/ -- License: Creative Commons 0
            </p>
            <p>
              writing - pen - wide 01.wav by Anthousai --
              https://freesound.org/s/337087/ -- License: Creative Commons 0
            </p>
          </div>
        </div>
        <div className="grid place-items-center">
          <div className="flex place-items-center gap-4">
            <img src={aiIcon} className="size-12" />
            <p>Say no to AI.</p>
          </div>
        </div>
        <div className="mt-4 ml-auto text-right">
          <p>Yours dearly,</p>
          <p>Loremus</p>
        </div>
      </main>
      <Tooltip>
        <TooltipTrigger>
          <div className="mb-8 border-2 border-blue-900 bg-yellow-50 p-2 text-blue-700">
            <InfoIcon />
          </div>
        </TooltipTrigger>
        <TooltipContent>Click on letter for sound effects.</TooltipContent>
      </Tooltip>
    </div>
  )
}
