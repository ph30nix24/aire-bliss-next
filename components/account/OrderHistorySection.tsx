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
          <p className="text-[10px] font-sans uppercase tracking-[0.24em] text-[#C8A96A]">
            02 / ACQUISITION LEDGER
          </p>
          <h2
            id="account-orders-heading"
            className="mt-2 font-serif text-3xl sm:text-4xl font-normal tracking-[-0.01em] text-[#F3EFE6]"
          >
            Order History
          </h2>
          <p className="mt-2.5 text-sm font-light leading-relaxed text-[#9A9288]">
            Select any dispatch entry below to inspect bottle editions, delivery
            destination, and settlement details.
          </p>
        </div>

        <span className="text-[10px] font-sans uppercase tracking-[0.22em] text-[#9A9288] tabular-nums shrink-0">
          {String(orders.length).padStart(2, "0")}{" "}
          {orders.length === 1 ? "ORDER" : "ORDERS"}
        </span>
      </div>

      {orders.length === 0 ? (
        <div className="mt-10 border-y border-[#F3EFE6]/12 py-20">
          <p className="text-[10px] font-sans uppercase tracking-[0.22em] text-[#C8A96A]">
            LEDGER EMPTY
          </p>
          <h3 className="mt-3 font-serif text-3xl font-normal text-[#F3EFE6]">
            No orders placed yet
          </h3>
          <p className="mt-2.5 max-w-md text-sm font-light leading-relaxed text-[#9A9288]">
            Explore our small-batch extraits, heritage attars, and atmospheric
            room mists to begin your collection.
          </p>
          <Link
            href="/shop"
            className="mt-8 inline-block rounded-none bg-[#F3EFE6] px-7 py-4 text-[11px] font-sans font-medium uppercase tracking-[0.2em] text-[#0D0B09] hover:bg-[#C8A96A] transition-colors"
          >
            EXPLORE COLLECTION →
          </Link>
        </div>
      ) : (
        <div className="mt-10 border-t border-[#F3EFE6]/12">
          {/* Desktop Ledger Column Headings */}
          <div className="hidden md:grid md:grid-cols-12 gap-4 border-b border-[#F3EFE6]/12 py-3.5 text-[10px] font-sans uppercase tracking-[0.22em] text-[#9A9288]">
            <span className="col-span-3">ORDER ID</span>
            <span className="col-span-3">DATE</span>
            <span className="col-span-2">ITEMS</span>
            <span className="col-span-2">TOTAL</span>
            <span className="col-span-2 text-right">STATUS</span>
          </div>

          <div className="divide-y divide-[#F3EFE6]/12 border-b border-[#F3EFE6]/12">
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
                    className="w-full py-6 text-left transition-colors hover:bg-[#161310]/55 cursor-pointer"
                  >
                    {/* Desktop Row */}
                    <div className="hidden md:grid md:grid-cols-12 items-center gap-4">
                      <span className="col-span-3 font-serif text-xl text-[#F3EFE6] tabular-nums">
                        {order.id}
                      </span>

                      <span className="col-span-3 text-[11px] font-sans uppercase tracking-[0.18em] text-[#9A9288] tabular-nums">
                        {order.date}
                      </span>

                      <span className="col-span-2 text-[11px] font-sans uppercase tracking-[0.18em] text-[#9A9288] tabular-nums">
                        {String(itemCount).padStart(2, "0")}{" "}
                        {itemCount === 1 ? "ITEM" : "ITEMS"}
                      </span>

                      <span className="col-span-2 font-serif text-lg text-[#F3EFE6] tabular-nums">
                        ₹{order.total.toLocaleString("en-IN")}
                      </span>

                      <span className="col-span-2 flex items-center justify-end gap-2.5">
                        <span
                          className={`text-[10px] font-sans uppercase tracking-[0.22em] ${
                            isDelivered ? "text-[#C8A96A]" : "text-[#F3EFE6]"
                          }`}
                        >
                          {order.status}
                        </span>
                        <ChevronDown
                          className={`h-3.5 w-3.5 text-[#9A9288] transition-transform duration-300 ${
                            isExpanded ? "rotate-180 text-[#C8A96A]" : ""
                          }`}
                          strokeWidth={1.35}
                        />
                      </span>
                    </div>

                    {/* Mobile Row */}
                    <div className="flex flex-col gap-3 md:hidden">
                      <div className="flex items-baseline justify-between gap-4">
                        <span className="font-serif text-xl text-[#F3EFE6] tabular-nums">
                          {order.id}
                        </span>
                        <span className="flex items-center gap-2">
                          <span
                            className={`text-[10px] font-sans uppercase tracking-[0.22em] ${
                              isDelivered ? "text-[#C8A96A]" : "text-[#F3EFE6]"
                            }`}
                          >
                            {order.status}
                          </span>
                          <ChevronDown
                            className={`h-3.5 w-3.5 text-[#9A9288] transition-transform duration-300 ${
                              isExpanded ? "rotate-180 text-[#C8A96A]" : ""
                            }`}
                            strokeWidth={1.35}
                          />
                        </span>
                      </div>

                      <div className="flex items-baseline justify-between gap-4 text-[11px] font-sans uppercase tracking-[0.18em] text-[#9A9288] tabular-nums">
                        <span>
                          {order.date} · {String(itemCount).padStart(2, "0")}{" "}
                          {itemCount === 1 ? "ITEM" : "ITEMS"}
                        </span>
                        <span className="font-serif text-base normal-case tracking-normal text-[#F3EFE6]">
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
                      <div className="border-t border-[#F3EFE6]/10 bg-[#161310]/45 px-5 sm:px-7 py-6 space-y-6">
                        {/* Ordered Fragrances */}
                        <div>
                          <p className="text-[10px] font-sans uppercase tracking-[0.22em] text-[#9A9288] mb-4">
                            ORDERED EDITIONS
                          </p>
                          <div className="divide-y divide-[#F3EFE6]/10 border-y border-[#F3EFE6]/10">
                            {order.items.map((item) => (
                              <div
                                key={`${order.id}-${item.id}-${item.size}`}
                                className="flex items-center justify-between gap-4 py-4"
                              >
                                <div className="flex items-center gap-4 min-w-0">
                                  <Link
                                    href={`/product/${item.id}`}
                                    className="relative h-20 w-16 shrink-0 overflow-hidden rounded-none border border-[#F3EFE6]/12 bg-[#0D0B09]"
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
                                      className="font-serif text-lg sm:text-xl text-[#F3EFE6] hover:text-[#C8A96A] transition-colors truncate block"
                                    >
                                      {item.name}
                                    </Link>
                                    <p className="mt-1 text-[10px] font-sans uppercase tracking-[0.2em] text-[#9A9288] tabular-nums">
                                      {item.size} · QTY {item.quantity}
                                    </p>
                                  </div>
                                </div>

                                <span className="font-serif text-base sm:text-lg text-[#F3EFE6] tabular-nums shrink-0">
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
                            <p className="text-[10px] font-sans uppercase tracking-[0.22em] text-[#9A9288]">
                              SHIPPING ADDRESS
                            </p>
                            <p className="mt-2 text-sm font-light leading-relaxed text-[#F3EFE6]/90">
                              {order.shippingAddress}
                            </p>
                          </div>

                          <div>
                            <p className="text-[10px] font-sans uppercase tracking-[0.22em] text-[#9A9288]">
                              PAYMENT METHOD
                            </p>
                            <p className="mt-2 text-sm font-light leading-relaxed text-[#F3EFE6]/90">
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
