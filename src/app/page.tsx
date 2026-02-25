"use client";

import Link from "next/link";
import {
  ArrowRight,
  Package,
  Globe,
  ShoppingBag,
  Truck,
  BarChart3,
  Zap,
  CheckCircle,
} from "lucide-react";
import { Button } from "@/components/ui/Button";

const features = [
  {
    icon: <Globe className="w-6 h-6 text-indigo-600" />,
    title: "Connect Your Shopify Store",
    description:
      "Link your Israeli Shopify store in minutes. Sync orders automatically without manual exports.",
  },
  {
    icon: <ShoppingBag className="w-6 h-6 text-indigo-600" />,
    title: "Smart Order Management",
    description:
      "View all unfulfilled orders in one place. Filter, sort, and track each shipment in real time.",
  },
  {
    icon: <Truck className="w-6 h-6 text-indigo-600" />,
    title: "Agent Fulfillment",
    description:
      "China agents get a unified dashboard to see all pending orders from all stores and mark them shipped.",
  },
  {
    icon: <BarChart3 className="w-6 h-6 text-indigo-600" />,
    title: "Full Visibility",
    description:
      "Payment status, fulfillment status, and tracking numbers — all in one clean interface.",
  },
];

const steps = [
  {
    step: "01",
    title: "Sign Up as Dropshipper",
    desc: "Create your account and connect your Shopify store.",
  },
  {
    step: "02",
    title: "Orders Sync Automatically",
    desc: "Unfulfilled orders appear instantly on your dashboard.",
  },
  {
    step: "03",
    title: "Agent Picks Up Orders",
    desc: "Your China agent sees all orders and begins processing.",
  },
  {
    step: "04",
    title: "Mark as Shipped",
    desc: "Agent updates status. You see tracking info in real time.",
  },
];

export default function LandingPage() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-indigo-950 via-indigo-900 to-purple-900 text-white">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-indigo-500 opacity-10 rounded-full blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-purple-500 opacity-10 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-28 text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-indigo-800/60 border border-indigo-600/50 rounded-full px-4 py-1.5 text-sm text-indigo-200 mb-8">
            <Zap className="w-3.5 h-3.5 text-yellow-400" />
            <span>Israel → China Dropshipping, Simplified</span>
          </div>

          {/* Headline */}
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight mb-6 leading-tight">
            UagentHub
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 to-purple-300">
              One Hub, Every Order
            </span>
          </h1>

          <p className="text-xl text-indigo-200 max-w-2xl mx-auto mb-10 leading-relaxed">
            The all-in-one platform connecting Israeli Shopify dropshippers with
            China sourcing agents. Sync orders, manage fulfillment, and ship
            faster — all in one place.
          </p>

          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/auth?mode=signup">
              <Button
                size="lg"
                className="bg-white! text-indigo-900! hover:bg-indigo-50! border-white! w-full sm:w-auto"
                rightIcon={<ArrowRight className="w-5 h-5" />}
              >
                Start for Free
              </Button>
            </Link>
            <Link href="/auth">
              <Button
                size="lg"
                variant="ghost"
                className="text-white! border! border-indigo-400! hover:bg-indigo-800/50! w-full sm:w-auto"
              >
                Sign In
              </Button>
            </Link>
          </div>

          {/* Trust indicators */}
          <div className="mt-12 flex flex-wrap justify-center gap-6 text-sm text-indigo-300">
            {[
              "No credit card required",
              "Setup in 5 minutes",
              "Free during beta",
            ].map((item) => (
              <div key={item} className="flex items-center gap-1.5">
                <CheckCircle className="w-4 h-4 text-emerald-400" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Everything you need to scale
            </h2>
            <p className="text-gray-500 text-lg max-w-xl mx-auto">
              Purpose-built for the Israel–China dropshipping workflow.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f) => (
              <div
                key={f.title}
                className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="bg-indigo-50 rounded-xl w-12 h-12 flex items-center justify-center mb-4">
                  {f.icon}
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{f.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">
                  {f.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              How it works
            </h2>
            <p className="text-gray-500 text-lg">
              From order to shipped in four simple steps.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((s, i) => (
              <div key={s.step} className="relative text-center">
                {i < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-[60%] w-full h-px bg-indigo-100 z-0" />
                )}
                <div className="relative z-10">
                  <div className="w-16 h-16 bg-indigo-600 text-white rounded-2xl flex items-center justify-center text-lg font-bold mx-auto mb-4 shadow-lg shadow-indigo-200">
                    {s.step}
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">
                    {s.title}
                  </h3>
                  <p className="text-sm text-gray-500">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-indigo-600 to-purple-700 text-white">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <Package className="w-16 h-16 mx-auto mb-6 opacity-80" />
          <h2 className="text-4xl font-bold mb-4">
            Ready to streamline your dropshipping?
          </h2>
          <p className="text-indigo-200 text-lg mb-8">
            Join UagentHub today and connect your store in minutes.
          </p>
          <Link href="/auth?mode=signup">
            <Button
              size="lg"
              className="bg-white! text-indigo-700! hover:bg-indigo-50! border-white!"
              rightIcon={<ArrowRight className="w-5 h-5" />}
            >
              Create Free Account
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-8">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-white">
            <div className="bg-indigo-600 text-white p-1.5 rounded-lg">
              <Package className="w-4 h-4" />
            </div>
            <span className="font-bold">UagentHub</span>
          </div>
          <p className="text-sm">© 2025 UagentHub. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
