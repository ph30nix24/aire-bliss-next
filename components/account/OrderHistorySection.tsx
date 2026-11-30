"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { useAtelierStore } from "@/components/AtelierStoreProvider";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";

export function OrderHistorySection() {
  const { orders } = useAtelierStore();
  const { refreshScrollTrigger } = useSmoothScroll();

  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleOrder = (orderId: string) => {
    setExpandedId((prev) => (prev === orderId ? null : orderId));
    window.setTimeout(() => refreshScrollTrigger(), 420);
  };

  return (
    <section aria-labelledby="account-orders-heading">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-[10px] font-sans uppercase tracking-[0.24em] text-champagne">
            02 / ACQUISITION LEDGER
          </p>
          <h2
            id="account-orders-heading"
            className="mt-2 font-serif text-3xl sm:text-4xl font-normal tracking-[-0.01em] text-ivory"
          >
            Order History
          </h2>
          <p className="mt-2.5 text-sm font-light leading-relaxed text-muted">
            Select any dispatch entry below to inspect bottle editions, delivery
            destination, and settlement details.
          </p>
        </div>

        <span className="text-[10px] font-sans uppercase tracking-[0.22em] text-muted tabular-nums shrink-0">
          {String(orders.length).padStart(2, "0")}{" "}
          {orders.length === 1 ? "ORDER" : "ORDERS"}
        </span>
      </div>

      {orders.length === 0 ? (
        <div className="mt-10 border-y border-ivory/12 py-20">
          <p className="text-[10px] font-sans uppercase tracking-[0.22em] text-champagne">
            LEDGER EMPTY
          </p>
          <h3 className="mt-3 font-serif text-3xl font-normal text-ivory">
            No orders placed yet
          </h3>
          <p className="mt-2.5 max-w-md text-sm font-light leading-relaxed text-muted">
            Explore our small-batch extraits, heritage attars, and atmospheric
            room mists to begin your collection.
          </p>
          <Link
            href="/shop"
            className="mt-8 inline-block rounded-none bg-ivory px-7 py-4 text-[11px] font-sans font-medium uppercase tracking-[0.2em] text-obsidian hover:bg-champagne transition-colors"
          >
            EXPLORE COLLECTION →
          </Link>
        </div>
      ) : (
        <div className="mt-10 border-t border-ivory/12">
          {/* Desktop Ledger Column Headings */}
          <div className="hidden md:grid md:grid-cols-12 gap-4 border-b border-ivory/12 py-3.5 text-[10px] font-sans uppercase tracking-[0.22em] text-muted">
            <span className="col-span-3">ORDER ID</span>
            <span className="col-span-3">DATE</span>
            <span className="col-span-2">ITEMS</span>
            <span className="col-span-2">TOTAL</span>
            <span className="col-span-2 text-right">STATUS</span>
          </div>

          <div className="divide-y divide-ivory/12 border-b border-ivory/12">
            {orders.map((order) => {
              const isExpanded = expandedId === order.id;
              const itemCount = order.items.reduce(
                (sum, item) => sum + item.quantity,
                0
              );
              const isDelivered = order.status === "DELIVERED";

              return (
                <div key={order.id}>
                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    onClick={() => toggleOrder(order.id)}
                    className="w-full py-6 text-left transition-colors hover:bg-surface/55 cursor-pointer"
                  >
                    {/* Desktop Row */}
                    <div className="hidden md:grid md:grid-cols-12 items-center gap-4">
                      <span className="col-span-3 font-serif text-xl text-ivory tabular-nums">
                        {order.id}
                      </span>

                      <span className="col-span-3 text-[11px] font-sans uppercase tracking-[0.18em] text-muted tabular-nums">
                        {order.date}
                      </span>

                      <span className="col-span-2 text-[11px] font-sans uppercase tracking-[0.18em] text-muted tabular-nums">
                        {String(itemCount).padStart(2, "0")}{" "}
                        {itemCount === 1 ? "ITEM" : "ITEMS"}
                      </span>

                      <span className="col-span-2 font-serif text-lg text-ivory tabular-nums">
                        ₹{order.total.toLocaleString("en-IN")}
                      </span>

                      <span className="col-span-2 flex items-center justify-end gap-2.5">
                        <span
                          className={`text-[10px] font-sans uppercase tracking-[0.22em] ${
                            isDelivered ? "text-champagne" : "text-ivory"
                          }`}
                        >
                          {order.status}
                        </span>
                        <ChevronDown
                          className={`h-3.5 w-3.5 text-muted transition-transform duration-300 ${
                            isExpanded ? "rotate-180 text-champagne" : ""
                          }`}
                          strokeWidth={1.35}
                        />
                      </span>
                    </div>

                    {/* Mobile Row */}
                    <div className="flex flex-col gap-3 md:hidden">
                      <div className="flex items-baseline justify-between gap-4">
                        <span className="font-serif text-xl text-ivory tabular-nums">
                          {order.id}
                        </span>
                        <span className="flex items-center gap-2">
                          <span
                            className={`text-[10px] font-sans uppercase tracking-[0.22em] ${
                              isDelivered ? "text-champagne" : "text-ivory"
                            }`}
                          >
                            {order.status}
                          </span>
                          <ChevronDown
                            className={`h-3.5 w-3.5 text-muted transition-transform duration-300 ${
                              isExpanded ? "rotate-180 text-champagne" : ""
                            }`}
                            strokeWidth={1.35}
                          />
                        </span>
                      </div>

                      <div className="flex items-baseline justify-between gap-4 text-[11px] font-sans uppercase tracking-[0.18em] text-muted tabular-nums">
                        <span>
                          {order.date} · {String(itemCount).padStart(2, "0")}{" "}
                          {itemCount === 1 ? "ITEM" : "ITEMS"}
                        </span>
                        <span className="font-serif text-base normal-case tracking-normal text-ivory">
                          ₹{order.total.toLocaleString("en-IN")}
                        </span>
                      </div>
                    </div>
                  </button>

                  {/* Smooth Inline Accordion Detail */}
                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      isExpanded
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="border-t border-ivory/10 bg-surface/45 px-5 sm:px-7 py-6 space-y-6">
                        {/* Ordered Fragrances */}
                        <div>
                          <p className="text-[10px] font-sans uppercase tracking-[0.22em] text-muted mb-4">
                            ORDERED EDITIONS
                          </p>
                          <div className="divide-y divide-ivory/10 border-y border-ivory/10">
                            {order.items.map((item) => (
                              <div
                                key={`${order.id}-${item.id}-${item.size}`}
                                className="flex items-center justify-between gap-4 py-4"
                              >
                                <div className="flex items-center gap-4 min-w-0">
                                  <Link
                                    href={`/product/${item.id}`}
                                    className="relative h-20 w-16 shrink-0 overflow-hidden rounded-none border border-ivory/12 bg-obsidian"
                                  >
                                    <Image
                                      src={item.image}
                                      alt={item.name}
                                      fill
                                      sizes="64px"
                                      className="object-cover"
                                    />
                                  </Link>

                                  <div className="min-w-0">
                                    <Link
                                      href={`/product/${item.id}`}
                                      className="font-serif text-lg sm:text-xl text-ivory hover:text-champagne transition-colors truncate block"
                                    >
                                      {item.name}
                                    </Link>
                                    <p className="mt-1 text-[10px] font-sans uppercase tracking-[0.2em] text-muted tabular-nums">
                                      {item.size} · QTY {item.quantity}
                                    </p>
                                  </div>
                                </div>

                                <span className="font-serif text-base sm:text-lg text-ivory tabular-nums shrink-0">
                                  ₹
                                  {(
                                    item.unitPrice * item.quantity
                                  ).toLocaleString("en-IN")}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Shipping Address & Payment Method */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-1">
                          <div>
                            <p className="text-[10px] font-sans uppercase tracking-[0.22em] text-muted">
                              SHIPPING ADDRESS
                            </p>
                            <p className="mt-2 text-sm font-light leading-relaxed text-ivory/90">
                              {order.shippingAddress}
                            </p>
                          </div>

                          <div>
                            <p className="text-[10px] font-sans uppercase tracking-[0.22em] text-muted">
                              PAYMENT METHOD
                            </p>
                            <p className="mt-2 text-sm font-light leading-relaxed text-ivory/90">
                              {order.paymentMethod}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}
