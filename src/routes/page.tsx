import { WindowManager } from "@/components/window"
import AppSystem from "@/components/app-system"
import bitmap from "@/assets/bitmap.png"
import monsterIcon from "@/assets/monster.png"

export default function Page() {
  return (
    <>
      <img
        src={bitmap}
        alt="wallpaper"
        className="pointer-events-none fixed top-0 h-screen w-screen object-cover"
      />
      <WindowManager className="h-screen w-screen p-4" id="window-manager">
        <AppSystem
          defaultHeight={300}
          defaultWidth={500}
          defaultX={100}
          defaultY={100}
          name="Monster"
          icon={monsterIcon}
          iconURL={monsterIcon}
        >
          <div className="pointer-events-auto h-full w-full overflow-scroll bg-red-200">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Possimus
            molestias non deserunt, perferendis soluta officia omnis odio quam
            rerum, natus, id consequuntur consequatur eveniet molestiae fugit
            impedit repellendus sint. Blanditiis.
          </div>
        </AppSystem>
      </WindowManager>
    </>
  )
}
