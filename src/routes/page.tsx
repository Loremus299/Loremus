import { Window, WindowManager } from "@/components/window"
import wallpaper from "@/assets/bitmap.png"

export default function Page() {
  return (
    <div>
      <img
        className="pointer-events-none fixed top-0 -z-50 h-screen w-screen object-cover"
        src={wallpaper}
        about="wallpaper"
      />
      <WindowManager className="h-screen w-screen" id="window-manager">
        <Window
          border={true}
          defaultHeight={150}
          defaultWidth={300}
          defaultX={100}
          defaultY={100}
        >
          <div className="h-full w-full overflow-scroll bg-red-100 p-2">
            <h1 className="text-xl font-semibold tracking-tight underline">
              Loremus
            </h1>
            <h2 className="text-sm text-muted-foreground">
              My little place on the internet.
            </h2>
            <h4 className="mt-2">
              I do game dev, web dev, art as my hobbies and publish them online
              for everyone to see :3 I hope you like them :3
            </h4>
          </div>
        </Window>

        <Window
          border={true}
          defaultHeight={150}
          defaultWidth={300}
          defaultX={500}
          defaultY={500}
        >
          <div className="h-full w-full overflow-scroll bg-red-100 p-2">
            <h1 className="text-xl font-semibold tracking-tight underline">
              Loremus
            </h1>
            <h2 className="text-sm text-muted-foreground">
              My little place on the internet.
            </h2>
            <h4 className="mt-2">
              I do game dev, web dev, art as my hobbies and publish them online
              for everyone to see :3 I hope you like them :3
            </h4>
          </div>
        </Window>
      </WindowManager>
    </div>
  )
}
