import githubIcon from "@/assets/socials/github.png"
import codebergIcon from "@/assets/socials/codeberg.png"
import gayIcon from "@/assets/socials/gay.png"
import itchIcon from "@/assets/socials/itch.png"
import bskyIcon from "@/assets/socials/bsky.png"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"

export default function UserWindow() {
  return (
    <div className="pointer-events-auto h-full w-full overflow-scroll bg-accent">
      <div className="flex gap-2 border-b-2 border-accent-foreground p-4">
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
      </div>
    </div>
  )
}
