import { ReactNode } from 'react'

interface TabHeaderProps {
  title: string
  children?: ReactNode
}

const TabHeader = ({ title, children }: TabHeaderProps) => {
  return (
    <div className="sticky top-0 z-40 bg-white shadow-sm md:hidden">
      <div className="px-4 py-3 border-b border-gray-200">
        <h1 className="text-xl font-bold text-gray-800 mb-2">{title}</h1>
        {children}
      </div>
    </div>
  )
}

export default TabHeader

