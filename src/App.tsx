import { createBrowserRouter, RouterProvider } from "react-router"
import { TooltipProvider } from "./components/ui/tooltip"
import Root from "./routes/page"
import Monster from "./routes/monster/page"
import User from "./routes/user/page"

const router = createBrowserRouter([
  { path: "/", Component: Root },
  { path: "/monster", Component: Monster },
  { path: "/user", Component: User },
])

export default function App() {
  return (
    <TooltipProvider>
      <RouterProvider router={router} />
    </TooltipProvider>
  )
}
