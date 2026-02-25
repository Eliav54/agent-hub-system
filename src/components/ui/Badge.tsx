import { FulfillmentStatus, PaymentStatus } from "@/lib/types";

type BadgeVariant =
  | "unfulfilled"
  | "shipped"
  | "delivered"
  | "paid"
  | "pending"
  | "refunded"
  | "connected"
  | "disconnected";

const variantStyles: Record<BadgeVariant, string> = {
  unfulfilled:
    "bg-amber-100 text-amber-800 border border-amber-200",
  shipped: "bg-blue-100 text-blue-800 border border-blue-200",
  delivered: "bg-green-100 text-green-800 border border-green-200",
  paid: "bg-emerald-100 text-emerald-800 border border-emerald-200",
  pending: "bg-yellow-100 text-yellow-800 border border-yellow-200",
  refunded: "bg-red-100 text-red-800 border border-red-200",
  connected: "bg-green-100 text-green-800 border border-green-200",
  disconnected: "bg-gray-100 text-gray-600 border border-gray-200",
};

interface BadgeProps {
  variant: BadgeVariant;
  label?: string;
}

const variantLabels: Record<BadgeVariant, string> = {
  unfulfilled: "Unfulfilled",
  shipped: "Shipped",
  delivered: "Delivered",
  paid: "Paid",
  pending: "Pending",
  refunded: "Refunded",
  connected: "Connected",
  disconnected: "Disconnected",
};

export function Badge({ variant, label }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${variantStyles[variant]}`}
    >
      {label ?? variantLabels[variant]}
    </span>
  );
}

export function FulfillmentBadge({
  status,
}: {
  status: FulfillmentStatus;
}) {
  return <Badge variant={status} />;
}

export function PaymentBadge({ status }: { status: PaymentStatus }) {
  return <Badge variant={status} />;
}
