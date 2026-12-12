import { createBrowserRouter, RouterProvider } from "react-router"
import { TooltipProvider } from "./components/ui/tooltip"
import Root from "./routes/page"
import Monster from "./routes/monster/page"

const router = createBrowserRouter([
  { path: "/", Component: Root },
  { path: "/monster", Component: Monster },
])

export default function App() {
  return (
    <TooltipProvider>
      <RouterProvider router={router} />
    </TooltipProvider>
  )
}
