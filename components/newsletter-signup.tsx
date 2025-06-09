import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Mail } from "lucide-react"

export function NewsletterSignup() {
  return (
    <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg flex items-center gap-2 text-blue-900">
          <Mail className="h-5 w-5" />
          न्यूज़लेटर सब्सक्राइब करें
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-blue-700 mb-4">अपने क्षेत्र की ताज़ा खबरें सीधे अपने ईमेल पर पाएं।</p>
        <div className="space-y-2">
          <Input type="email" placeholder="आपका ईमेल पता" className="border-blue-200 focus:border-blue-500" />
          <Button className="w-full bg-blue-600 hover:bg-blue-700">सब्सक्राइब करें</Button>
        </div>
      </CardContent>
    </Card>
  )
}
