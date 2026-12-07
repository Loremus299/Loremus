import App from "@/components/app"
import { Window, WindowManager } from "@/components/window"

export default function Page() {
  return (
    <div>
      <WindowManager className="h-screen w-screen" id="window-manager" />
      <div className="grid gap-4 p-4">
        <App
          icon="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fpngimg.com%2Fuploads%2Fwikipedia%2Fwikipedia_PNG7.png&f=1&nofb=1&ipt=966792afd02b98e06dcdea2648c59378a6e19ce5a2aa7db6f5d10cefabca48f0&ipo=images"
          node={
            <Window
              border={true}
              defaultHeight={250}
              defaultWidth={450}
              defaultX={50}
              defaultY={50}
              onClose={() => window.alert("window closed")}
              onMinimize={() => window.alert("window minimized")}
              onFullScreen={() => window.alert("window fullscreen")}
            >
              <div className="h-full w-full bg-amber-600"></div>
            </Window>
          }
          parentId="window-manager"
        >
          Wikipedia
        </App>
        <App
          icon="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fpngimg.com%2Fuploads%2Fwikipedia%2Fwikipedia_PNG7.png&f=1&nofb=1&ipt=966792afd02b98e06dcdea2648c59378a6e19ce5a2aa7db6f5d10cefabca48f0&ipo=images"
          node={
            <Window
              border={true}
              defaultHeight={250}
              defaultWidth={450}
              defaultX={50}
              defaultY={50}
              onClose={() => window.alert("window closed")}
              onMinimize={() => window.alert("window minimized")}
              onFullScreen={() => window.alert("window fullscreen")}
            >
              <div className="h-full w-full bg-amber-600"></div>
            </Window>
          }
          parentId="window-manager"
        >
          Wikipedia
        </App>
      </div>
    </div>
  )
}
