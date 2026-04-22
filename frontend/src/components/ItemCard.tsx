// components/ItemCard.tsx
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { Item } from "@/types/item";
import { getStatusColor } from "@/lib/statusColor";
import { format } from "date-fns";

const ItemCard = ({ item }: { item: Item }) => {
  return (
    <Card className="rounded-2xl shadow-sm">
      <CardContent className="p-4 flex justify-between items-center">
        <div>
          <h3 className="font-semibold">{item.name}</h3>
          <p className="text-sm text-gray-500">{item.category}</p>
          <p className="text-xs">
            Exp: {format(new Date(item.expiryDate), "dd MMM yyyy")}
          </p>
        </div>

        <Badge className={getStatusColor(item.status)}>
          {item.status}
        </Badge>
      </CardContent>
    </Card>
  );
};

export default ItemCard;