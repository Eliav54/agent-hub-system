"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  Store,
  Package,
  AlertCircle,
  CheckCircle,
  ShoppingBag,
  TrendingUp,
  Clock,
  Plus,
  ExternalLink,
  RefreshCw,
  Truck,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { Button } from "@/components/ui/Button";
import { FulfillmentBadge, PaymentBadge } from "@/components/ui/Badge";
import { formatDate, formatCurrency } from "@/lib/mockData";
import { FulfillmentStatus } from "@/lib/types";

type FilterStatus = "all" | FulfillmentStatus;

function StoreCard({
  storeName,
  shopifyUrl,
  connected,
}: {
  storeName: string;
  shopifyUrl: string;
  connected: boolean;
}) {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-5 flex items-center justify-between shadow-sm">
      <div className="flex items-center gap-4">
        <div className="bg-green-50 border border-green-200 rounded-xl p-3">
          <Store className="w-6 h-6 text-green-600" />
        </div>
        <div>
          <p className="font-semibold text-gray-900">{storeName}</p>
          <a
            href={`https://${shopifyUrl}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-indigo-500 hover:underline flex items-center gap-1 mt-0.5"
          >
            {shopifyUrl}
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>
      <div className="flex items-center gap-3">
        {connected ? (
          <span className="flex items-center gap-1.5 text-xs font-medium text-green-700 bg-green-50 border border-green-200 rounded-full px-3 py-1">
            <CheckCircle className="w-3.5 h-3.5" />
            Connected
          </span>
        ) : (
          <span className="flex items-center gap-1.5 text-xs font-medium text-amber-700 bg-amber-50 border border-amber-200 rounded-full px-3 py-1">
            <AlertCircle className="w-3.5 h-3.5" />
            Disconnected
          </span>
        )}
        <Button variant="ghost" size="sm">
          <RefreshCw className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}

function ConnectShopifyModal({
  onClose,
  onConnect,
}: {
  onClose: () => void;
  onConnect: (storeName: string, url: string) => void;
}) {
  const [storeName, setStoreName] = useState("");
  const [shopifyUrl, setShopifyUrl] = useState("");
  const [step, setStep] = useState<"form" | "connecting" | "success">("form");

  const handleConnect = async () => {
    if (!storeName || !shopifyUrl) return;
    setStep("connecting");
    await new Promise((r) => setTimeout(r, 1500));
    setStep("success");
    onConnect(storeName, shopifyUrl);
    setTimeout(onClose, 1500);
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6">
        {step === "form" && (
          <>
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-green-50 p-2 rounded-xl border border-green-200">
                <ShoppingBag className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <h2 className="font-bold text-gray-900">Connect Shopify Store</h2>
                <p className="text-xs text-gray-500">
                  Link your store to start syncing orders
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Store Name
                </label>
                <input
                  type="text"
                  value={storeName}
                  onChange={(e) => setStoreName(e.target.value)}
                  placeholder="e.g. My Awesome Store"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Shopify URL
                </label>
                <div className="flex">
                  <span className="inline-flex items-center px-3 bg-gray-50 border border-r-0 border-gray-300 rounded-l-lg text-sm text-gray-500">
                    https://
                  </span>
                  <input
                    type="text"
                    value={shopifyUrl}
                    onChange={(e) => setShopifyUrl(e.target.value)}
                    placeholder="yourstore.myshopify.com"
                    className="flex-1 px-3.5 py-2.5 rounded-r-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
              </div>

              <div className="bg-indigo-50 rounded-xl p-4 border border-indigo-100">
                <p className="text-xs text-indigo-700 font-medium mb-1">
                  What happens next?
                </p>
                <ul className="text-xs text-indigo-600 space-y-1">
                  <li>• We&apos;ll connect to your Shopify via OAuth</li>
                  <li>• Your unfulfilled orders will sync automatically</li>
                  <li>• Agents will be notified of new orders</li>
                </ul>
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <Button variant="secondary" onClick={onClose} className="flex-1">
                Cancel
              </Button>
              <Button
                variant="primary"
                onClick={handleConnect}
                disabled={!storeName || !shopifyUrl}
                className="flex-1"
              >
                Connect Store
              </Button>
            </div>
          </>
        )}

        {step === "connecting" && (
          <div className="py-8 text-center">
            <div className="w-16 h-16 bg-indigo-50 rounded-full flex items-center justify-center mx-auto mb-4">
              <RefreshCw className="w-8 h-8 text-indigo-600 animate-spin" />
            </div>
            <p className="font-semibold text-gray-900 mb-1">Connecting store...</p>
            <p className="text-sm text-gray-500">
              Authenticating with Shopify API
            </p>
          </div>
        )}

        {step === "success" && (
          <div className="py-8 text-center">
            <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
            <p className="font-semibold text-gray-900 mb-1">Store Connected!</p>
            <p className="text-sm text-gray-500">
              Your orders will start syncing shortly.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default function CustomerDashboard() {
  const router = useRouter();
  const { currentUser, isAuthenticated, orders, stores, connectStore } =
    useApp();
  const [filterStatus, setFilterStatus] = useState<FilterStatus>("unfulfilled");
  const [showConnectModal, setShowConnectModal] = useState(false);

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/auth");
    } else if (currentUser?.role !== "customer") {
      router.push("/dashboard/agent");
    }
  }, [isAuthenticated, currentUser, router]);

  if (!currentUser || currentUser.role !== "customer") return null;

  // Filter orders for this customer's stores
  const customerStoreIds = stores
    .filter((s) => s.user_id === currentUser.id)
    .map((s) => s.id);

  // For demo: show Jepeta's orders for the demo customer
  const myOrders = orders.filter(
    (o) =>
      customerStoreIds.includes(o.store_id) ||
      (currentUser.id === "user-1" && o.store_id === "store-1")
  );

  const filteredOrders =
    filterStatus === "all"
      ? myOrders
      : myOrders.filter((o) => o.fulfillment_status === filterStatus);

  const myStores = stores.filter(
    (s) =>
      s.user_id === currentUser.id ||
      (currentUser.id === "user-1" && s.id === "store-1")
  );

  // Stats
  const unfulfilled = myOrders.filter(
    (o) => o.fulfillment_status === "unfulfilled"
  ).length;
  const shipped = myOrders.filter(
    (o) => o.fulfillment_status === "shipped"
  ).length;
  const totalRevenue = myOrders
    .filter((o) => o.payment_status === "paid")
    .reduce((sum, o) => sum + o.total, 0);

  const stats = [
    {
      label: "Total Orders",
      value: myOrders.length,
      icon: <Package className="w-5 h-5 text-indigo-600" />,
      bg: "bg-indigo-50",
    },
    {
      label: "Unfulfilled",
      value: unfulfilled,
      icon: <Clock className="w-5 h-5 text-amber-600" />,
      bg: "bg-amber-50",
    },
    {
      label: "Shipped",
      value: shipped,
      icon: <Truck className="w-5 h-5 text-blue-600" />,
      bg: "bg-blue-50",
    },
    {
      label: "Total Revenue",
      value: formatCurrency(totalRevenue),
      icon: <TrendingUp className="w-5 h-5 text-green-600" />,
      bg: "bg-green-50",
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">
          Dropshipper Dashboard
        </h1>
        <p className="text-gray-500 mt-1">
          Welcome back, {currentUser.name} — manage your stores and orders.
        </p>
      </div>

      {/* Stats row */}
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

      {/* Connected Stores */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900">
            Connected Stores
          </h2>
          <Button
            variant="primary"
            size="sm"
            onClick={() => setShowConnectModal(true)}
            leftIcon={<Plus className="w-4 h-4" />}
          >
            Connect Store
          </Button>
        </div>

        {myStores.length === 0 ? (
          <div className="bg-white rounded-2xl border border-dashed border-gray-300 p-12 text-center">
            <ShoppingBag className="w-10 h-10 text-gray-300 mx-auto mb-3" />
            <p className="font-medium text-gray-500 mb-2">No stores connected</p>
            <p className="text-sm text-gray-400 mb-4">
              Connect your Shopify store to start syncing orders.
            </p>
            <Button
              variant="primary"
              size="sm"
              onClick={() => setShowConnectModal(true)}
            >
              Connect Your First Store
            </Button>
          </div>
        ) : (
          <div className="space-y-3">
            {myStores.map((store) => (
              <StoreCard
                key={store.id}
                storeName={store.store_name}
                shopifyUrl={store.shopify_url}
                connected={store.connected}
              />
            ))}
          </div>
        )}
      </div>

      {/* Orders Table */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900">Orders</h2>
          <div className="flex items-center gap-2">
            {(["all", "unfulfilled", "shipped", "delivered"] as FilterStatus[]).map(
              (status) => (
                <button
                  key={status}
                  onClick={() => setFilterStatus(status)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer capitalize ${
                    filterStatus === status
                      ? "bg-indigo-600 text-white"
                      : "bg-white text-gray-600 border border-gray-200 hover:border-gray-300"
                  }`}
                >
                  {status === "all" ? "All" : status}
                </button>
              )
            )}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
          {filteredOrders.length === 0 ? (
            <div className="p-12 text-center">
              <Package className="w-10 h-10 text-gray-300 mx-auto mb-3" />
              <p className="font-medium text-gray-500">No orders found</p>
              <p className="text-sm text-gray-400 mt-1">
                {filterStatus !== "all"
                  ? `No ${filterStatus} orders at the moment.`
                  : "Orders will appear here once your store syncs."}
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
                      Fulfillment
                    </th>
                    <th className="text-left px-6 py-3.5 font-medium text-gray-500">
                      Tracking
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {filteredOrders.map((order) => (
                    <tr
                      key={order.id}
                      className="hover:bg-gray-50 transition-colors"
                    >
                      <td className="px-6 py-4">
                        <span className="font-mono font-semibold text-indigo-600">
                          {order.order_number}
                        </span>
                        <span className="text-gray-400 text-xs ml-2">
                          {order.items} item{order.items !== 1 ? "s" : ""}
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
                      <td className="px-6 py-4">
                        {order.tracking_number ? (
                          <span className="font-mono text-xs text-gray-600 bg-gray-100 px-2 py-1 rounded">
                            {order.tracking_number}
                          </span>
                        ) : (
                          <span className="text-gray-300 text-xs">—</span>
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

      {/* Connect Modal */}
      {showConnectModal && (
        <ConnectShopifyModal
          onClose={() => setShowConnectModal(false)}
          onConnect={connectStore}
        />
      )}
    </div>
  );
}
