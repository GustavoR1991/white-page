import { MenuIcon } from 'lucide-react'
import { Button } from '../ui/button'

export function Header() {
  return (
    <header className="h-15 bg-gray-400 rounded-b-lg">
      <span className="flex items-center ml-4 justify-start h-full">
        <Button className="bg-transparent hover:bg-gray-500 [&_svg]:h-8 [&_svg]:w-8" size="icon">
          <MenuIcon className="text-white size-4" />
        </Button>
      </span>
    </header >
  )
}