import type React from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface SidebarWidgetProps {
  title: string
  children: React.ReactNode
}

export function SidebarWidget({ title, children }: SidebarWidgetProps) {
  return (
    <Card className="bg-white border border-gray-200">
      <CardHeader className="pb-3 border-b border-gray-100">
        <CardTitle className="text-lg text-gray-900">{title}</CardTitle>
      </CardHeader>
      <CardContent className="pt-4">{children}</CardContent>
    </Card>
  )
}
