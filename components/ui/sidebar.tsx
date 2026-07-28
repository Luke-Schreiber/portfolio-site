import { useMobile } from "@/hooks/use-mobile"

const MyComponent = () => {
  const isMobile = useMobile()

  return <div>{isMobile ? <p>This is mobile</p> : <p>This is desktop</p>}</div>
}

export default MyComponent

