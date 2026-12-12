import { createBrowserRouter, RouterProvider } from "react-router"
import { TooltipProvider } from "./components/ui/tooltip"
import Root from "./routes/page"

const router = createBrowserRouter([{ path: "/", Component: Root }])

export default function App() {
  return (
    <TooltipProvider>
      <RouterProvider router={router} />
    </TooltipProvider>
  )
}
