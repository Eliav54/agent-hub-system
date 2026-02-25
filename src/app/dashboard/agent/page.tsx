"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  Package,
  Truck,
  CheckCircle,
  Clock,
  Filter,
  Store,
  AlertTriangle,
  ChevronDown,
  X,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { Button } from "@/components/ui/Button";
import { FulfillmentBadge, PaymentBadge } from "@/components/ui/Badge";
import { formatDate, formatCurrency } from "@/lib/mockData";
import { Order } from "@/lib/types";

function ShipModal({
  order,
  onConfirm,
  onClose,
}: {
  order: Order;
  onConfirm: (orderId: string, tracking: string) => void;
  onClose: () => void;
}) {
  const [tracking, setTracking] = useState(
    `CN${Math.floor(Math.random() * 9000000000 + 1000000000)}HK`
  );
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const handleConfirm = async () => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    onConfirm(order.id, tracking);
    setDone(true);
    setLoading(false);
    setTimeout(onClose, 1200);
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6">
        {!done ? (
          <>
            <div className="flex items-start justify-between mb-5">
              <div className="flex items-center gap-3">
                <div className="bg-blue-50 p-2 rounded-xl border border-blue-200">
                  <Truck className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <h2 className="font-bold text-gray-900">Mark as Shipped</h2>
                  <p className="text-xs text-gray-500">
                    Order {order.order_number} from {order.store_name}
                  </p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="text-gray-400 hover:text-gray-600 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="bg-gray-50 rounded-xl p-4 mb-4 border border-gray-100">
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div>
                  <p className="text-gray-400 text-xs mb-0.5">Customer</p>
                  <p className="font-medium text-gray-800">
                    {order.customer_name}
                  </p>
                </div>
                <div>
                  <p className="text-gray-400 text-xs mb-0.5">Total</p>
                  <p className="font-medium text-gray-800">
                    {formatCurrency(order.total)}
                  </p>
                </div>
                <div>
                  <p className="text-gray-400 text-xs mb-0.5">Items</p>
                  <p className="font-medium text-gray-800">{order.items}</p>
                </div>
                <div>
                  <p className="text-gray-400 text-xs mb-0.5">Date</p>
                  <p className="font-medium text-gray-800">
                    {formatDate(order.date)}
                  </p>
                </div>
              </div>
            </div>

            <div className="mb-5">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Tracking Number
              </label>
              <input
                type="text"
                value={tracking}
                onChange={(e) => setTracking(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="e.g. CN1234567890HK"
              />
              <p className="text-xs text-gray-400 mt-1">
                Enter the carrier tracking number for this shipment.
              </p>
            </div>

            <div className="flex gap-3">
              <Button variant="secondary" onClick={onClose} className="flex-1">
                Cancel
              </Button>
              <Button
                variant="success"
                loading={loading}
                onClick={handleConfirm}
                className="flex-1"
                leftIcon={<Truck className="w-4 h-4" />}
              >
                Mark as Shipped
              </Button>
            </div>
          </>
        ) : (
          <div className="py-8 text-center">
            <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
            <p className="font-semibold text-gray-900 mb-1">Order Shipped!</p>
            <p className="text-sm text-gray-500">
              Tracking: <span className="font-mono font-medium">{tracking}</span>
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default function AgentDashboard() {
  const router = useRouter();
  const { currentUser, isAuthenticated, orders, stores, markAsShipped } =
    useApp();

  const [selectedStore, setSelectedStore] = useState<string>("all");
  const [filterStatus, setFilterStatus] = useState<
    "all" | "unfulfilled" | "shipped"
  >("unfulfilled");
  const [shipOrder, setShipOrder] = useState<Order | null>(null);
  const [storeDropdownOpen, setStoreDropdownOpen] = useState(false);

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/auth");
    } else if (currentUser?.role !== "agent") {
      router.push("/dashboard/customer");
    }
  }, [isAuthenticated, currentUser, router]);

  if (!currentUser || currentUser.role !== "agent") return null;

  // Aggregate ALL orders from all stores
  const allOrders = orders;

  // Apply filters
  const filtered = allOrders.filter((o) => {
    const matchesStore =
      selectedStore === "all" || o.store_name === selectedStore;
    const matchesStatus =
      filterStatus === "all" || o.fulfillment_status === filterStatus;
    return matchesStore && matchesStatus;
  });

  // Unique store names
  const storeNames = Array.from(new Set(orders.map((o) => o.store_name)));

  // Stats
  const totalUnfulfilled = allOrders.filter(
    (o) => o.fulfillment_status === "unfulfilled"
  ).length;
  const totalShipped = allOrders.filter(
    (o) => o.fulfillment_status === "shipped"
  ).length;
  const urgentOrders = allOrders.filter(
    (o) =>
      o.fulfillment_status === "unfulfilled" && o.payment_status === "paid"
  ).length;

  const stats = [
    {
      label: "Total Orders",
      value: allOrders.length,
      icon: <Package className="w-5 h-5 text-indigo-600" />,
      bg: "bg-indigo-50",
    },
    {
      label: "Unfulfilled",
      value: totalUnfulfilled,
      icon: <Clock className="w-5 h-5 text-amber-600" />,
      bg: "bg-amber-50",
    },
    {
      label: "Shipped",
      value: totalShipped,
      icon: <Truck className="w-5 h-5 text-blue-600" />,
      bg: "bg-blue-50",
    },
    {
      label: "Urgent (Paid)",
      value: urgentOrders,
      icon: <AlertTriangle className="w-5 h-5 text-red-600" />,
      bg: "bg-red-50",
    },
  ];

  const handleMarkShipped = (orderId: string, tracking: string) => {
    markAsShipped(orderId, tracking);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Agent Dashboard</h1>
        <p className="text-gray-500 mt-1">
          Welcome, {currentUser.name} — aggregate view of all connected stores.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((s) => (
          <div
            key={s.label}
            className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm"
          >
            <div
              className={`${s.bg} rounded-xl w-10 h-10 flex items-center justify-center mb-3`}
            >
              {s.icon}
            </div>
            <p className="text-2xl font-bold text-gray-900">{s.value}</p>
            <p className="text-sm text-gray-500 mt-0.5">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Connected Stores Summary */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        {stores.map((store) => {
          const storeOrders = orders.filter((o) => o.store_id === store.id);
          const pending = storeOrders.filter(
            (o) => o.fulfillment_status === "unfulfilled"
          ).length;
          return (
            <div
              key={store.id}
              className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm flex items-center gap-4"
            >
              <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-3">
                <Store className="w-5 h-5 text-indigo-600" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-gray-900 truncate">
                  {store.store_name}
                </p>
                <p className="text-xs text-gray-500 truncate">
                  {store.shopify_url}
                </p>
              </div>
              <div className="text-right">
                <p className="text-lg font-bold text-indigo-600">{pending}</p>
                <p className="text-xs text-gray-400">pending</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Orders Master View */}
      <div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <h2 className="text-lg font-semibold text-gray-900">
            All Orders
            <span className="ml-2 text-sm font-normal text-gray-400">
              ({filtered.length} showing)
            </span>
          </h2>

          <div className="flex items-center gap-2">
            {/* Store filter */}
            <div className="relative">
              <button
                onClick={() => setStoreDropdownOpen(!storeDropdownOpen)}
                className="flex items-center gap-2 px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-gray-600 hover:border-gray-300 transition cursor-pointer"
              >
                <Filter className="w-4 h-4 text-gray-400" />
                <span>
                  {selectedStore === "all" ? "All Stores" : selectedStore}
                </span>
                <ChevronDown className="w-4 h-4 text-gray-400" />
              </button>

              {storeDropdownOpen && (
                <div className="absolute right-0 mt-1 bg-white border border-gray-200 rounded-xl shadow-lg z-10 min-w-44 py-1">
                  <button
                    onClick={() => {
                      setSelectedStore("all");
                      setStoreDropdownOpen(false);
                    }}
                    className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 transition cursor-pointer ${
                      selectedStore === "all"
                        ? "text-indigo-600 font-medium"
                        : "text-gray-700"
                    }`}
                  >
                    All Stores
                  </button>
                  {storeNames.map((name) => (
                    <button
                      key={name}
                      onClick={() => {
                        setSelectedStore(name);
                        setStoreDropdownOpen(false);
                      }}
                      className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 transition cursor-pointer ${
                        selectedStore === name
                          ? "text-indigo-600 font-medium"
                          : "text-gray-700"
                      }`}
                    >
                      {name}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Status filter tabs */}
            {(["all", "unfulfilled", "shipped"] as const).map((status) => (
              <button
                key={status}
                onClick={() => setFilterStatus(status)}
                className={`px-3 py-2 rounded-lg text-xs font-medium transition-all cursor-pointer capitalize ${
                  filterStatus === status
                    ? "bg-indigo-600 text-white"
                    : "bg-white text-gray-600 border border-gray-200 hover:border-gray-300"
                }`}
              >
                {status === "all" ? "All" : status}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
          {filtered.length === 0 ? (
            <div className="p-12 text-center">
              <CheckCircle className="w-10 h-10 text-green-300 mx-auto mb-3" />
              <p className="font-medium text-gray-500">All caught up!</p>
              <p className="text-sm text-gray-400 mt-1">
                No {filterStatus !== "all" ? filterStatus : ""} orders to show.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-100 bg-gray-50">
                    <th className="text-left px-6 py-3.5 font-medium text-gray-500">
                      Order
                    </th>
                    <th className="text-left px-6 py-3.5 font-medium text-gray-500">
                      Store
                    </th>
                    <th className="text-left px-6 py-3.5 font-medium text-gray-500">
                      Date
                    </th>
                    <th className="text-left px-6 py-3.5 font-medium text-gray-500">
                      Customer
                    </th>
                    <th className="text-right px-6 py-3.5 font-medium text-gray-500">
                      Total
                    </th>
                    <th className="text-center px-6 py-3.5 font-medium text-gray-500">
                      Payment
                    </th>
                    <th className="text-center px-6 py-3.5 font-medium text-gray-500">
                      Status
                    </th>
                    <th className="text-center px-6 py-3.5 font-medium text-gray-500">
                      Action
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {filtered.map((order) => (
                    <tr
                      key={order.id}
                      className={`hover:bg-gray-50 transition-colors ${
                        order.fulfillment_status === "unfulfilled" &&
                        order.payment_status === "paid"
                          ? "bg-amber-50/30"
                          : ""
                      }`}
                    >
                      <td className="px-6 py-4">
                        <span className="font-mono font-semibold text-indigo-600">
                          {order.order_number}
                        </span>
                        <span className="text-gray-400 text-xs ml-2">
                          {order.items} item{order.items !== 1 ? "s" : ""}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="inline-flex items-center gap-1.5 text-gray-700 font-medium">
                          <Store className="w-3.5 h-3.5 text-gray-400" />
                          {order.store_name}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-gray-600">
                        {formatDate(order.date)}
                      </td>
                      <td className="px-6 py-4 text-gray-700 font-medium">
                        {order.customer_name}
                      </td>
                      <td className="px-6 py-4 text-right font-semibold text-gray-900">
                        {formatCurrency(order.total)}
                      </td>
                      <td className="px-6 py-4 text-center">
                        <PaymentBadge status={order.payment_status} />
                      </td>
                      <td className="px-6 py-4 text-center">
                        <FulfillmentBadge status={order.fulfillment_status} />
                      </td>
                      <td className="px-6 py-4 text-center">
                        {order.fulfillment_status === "unfulfilled" ? (
                          <Button
                            size="sm"
                            variant="success"
                            onClick={() => setShipOrder(order)}
                            leftIcon={<Truck className="w-3.5 h-3.5" />}
                          >
                            Mark Shipped
                          </Button>
                        ) : order.tracking_number ? (
                          <span className="font-mono text-xs text-gray-600 bg-gray-100 px-2 py-1 rounded">
                            {order.tracking_number}
                          </span>
                        ) : (
                          <CheckCircle className="w-5 h-5 text-green-500 mx-auto" />
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Ship modal */}
      {shipOrder && (
        <ShipModal
          order={shipOrder}
          onConfirm={handleMarkShipped}
          onClose={() => setShipOrder(null)}
        />
      )}
    </div>
  );
}
