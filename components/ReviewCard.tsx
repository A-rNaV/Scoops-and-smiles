import {
  Avatar,
  AvatarFallback
} from "@/components/ui/avatar"
import { Card, CardContent } from "@/components/ui/card"

export default function ReviewCard() {
  return (
    <Card>
      <CardContent className="p-6">
        <Avatar>
          <AvatarFallback>
            JD
          </AvatarFallback>
        </Avatar>

        <p className="mt-4">
          Amazing flavours and fantastic
          service.
        </p>

        <h4 className="font-bold mt-2">
          John Doe
        </h4>
      </CardContent>
    </Card>
  )
}