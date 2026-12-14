import githubIcon from "@/assets/socials/github.png"
import codebergIcon from "@/assets/socials/codeberg.png"
import gayIcon from "@/assets/socials/gay.png"
import itchIcon from "@/assets/socials/itch.png"
import bskyIcon from "@/assets/socials/bsky.png"
import aiIcon from "@/assets/ai.png"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"

export default function UserWindow() {
  return (
    <div className="pointer-events-auto h-full w-full overflow-scroll bg-accent">
      <div className="mb-4 flex gap-4 border-b-2 border-accent-foreground bg-purple-200 pl-2 text-sm">
        <Tooltip>
          <TooltipTrigger>File</TooltipTrigger>
          <TooltipContent>I love you :3</TooltipContent>
        </Tooltip>
        <Tooltip>
          <TooltipTrigger>Navigation</TooltipTrigger>
          <TooltipContent>Title, description, socials, credits.</TooltipContent>
        </Tooltip>
        <Tooltip>
          <TooltipTrigger>Help</TooltipTrigger>
          <TooltipContent>Fullscreen for reviews.</TooltipContent>
        </Tooltip>
      </div>
      <div className="flex gap-2 border-b-2 border-accent-foreground p-4 pt-0">
        <img src="/favicon.png" className="size-8" />
        <div>
          <h1 className="text-xl tracking-tight">Loremus</h1>
        </div>
      </div>
      <div className="border-b-2 border-accent-foreground p-4 leading-5 tracking-tight">
        My little place on the internet ;3 I like to make art, video games, web
        design and development stuff. I hope you enjoy it :3
      </div>
      <div className="grid grid-cols-2 border-b-2 border-accent-foreground leading-5 tracking-tight">
        <div className="border-r-2 border-accent-foreground p-4">
          <h3 className="text-lg font-bold tracking-tighter">Socials</h3>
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
        </div>
        <div className="grid place-items-center">
          <div className="flex place-items-center gap-4">
            <img src={aiIcon} className="size-12" />
            <p>Say no to AI.</p>
          </div>
        </div>
      </div>
      <div className="border-b-2 border-accent-foreground p-4 leading-5 tracking-tight">
        <h3 className="text-lg font-bold tracking-tighter">Credits</h3>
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
      </div>
    </div>
  )
}
