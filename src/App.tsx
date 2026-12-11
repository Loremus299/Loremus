import { createBrowserRouter, RouterProvider } from "react-router"
import Root from "./routes/page"

const router = createBrowserRouter([{ path: "/", Component: Root }])

export default function App() {
  return (
    <>
      <title>Loremus</title>
      <main>
        <RouterProvider router={router} />
      </main>
    </>
  )
}
