import pic from "../../public/favicon.png"

export default function UserWindow() {
  return (
    <div className="pointer-events-auto h-full w-full overflow-scroll bg-accent">
      <div className="flex gap-2 border-b-2 border-accent-foreground p-4">
        <img src={pic} className="size-8" />
        <div>
          <h1 className="text-xl tracking-tight">Loremus</h1>
        </div>
      </div>
      <div className="p-4 leading-5 tracking-tight">
        My little place on the internet ;3 I like to make art, video games, web
        design and development stuff. I hope you enjoy it :3
      </div>
    </div>
  )
}
