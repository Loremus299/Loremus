import { Window, WindowManager } from "@/components/window"

export default function Page() {
  return (
    <WindowManager className="h-screen w-screen">
      <Window
        border={true}
        defaultHeight={250}
        defaultWidth={450}
        defaultX={50}
        defaultY={54}
        onClose={() => window.alert("window closed")}
        onMinimize={() => window.alert("window minimized")}
        onFullScreen={() => window.alert("window fullscreen")}
      >
        <div className="h-full w-full bg-amber-600"></div>
      </Window>
    </WindowManager>
  )
}
