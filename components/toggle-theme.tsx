import { useTheme } from "next-themes"
import { Kbd } from "./ui/kbd"
import { Button } from "./ui/button"

function ThemeIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-6"
    >
      <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
      <path d="M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0"></path>
      <path d="M12 3l0 18"></path>
      <path d="M12 9l4.65 -4.65"></path>
      <path d="M12 14.3l7.37 -7.37"></path>
      <path d="M12 19.6l8.85 -8.85"></path>
    </svg>
  )
}

export default function ToggleTheme() {
  const { setTheme, theme } = useTheme()

  return (
    <p className="mb-3 flex items-center justify-end gap-2 text-xs text-muted-foreground">
      <span>
        <Kbd>D</Kbd>를 눌러 테마를 변경할 수 있습니다.
      </span>
      <Button
        variant="ghost"
        size="icon-lg"
        onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      >
        <ThemeIcon />
      </Button>
    </p>
  )
}
