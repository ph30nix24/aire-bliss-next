"use client";

import { useEffect, useState, type FormEvent } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import { useAtelierStore, type AddressInput } from "@/components/AtelierStoreProvider";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";
import {
  AuthSquareCheckbox,
  HairlineInput,
} from "@/components/auth/AuthFormPrimitives";
import {
  ADDRESS_TYPE_OPTIONS,
  type AddressType,
  type SavedAddress,
} from "@/lib/account";

const EMPTY_ADDRESS_FORM: AddressInput = {
  fullName: "",
  phone: "",
  street: "",
  city: "",
  state: "",
  pinCode: "",
  type: "Home",
  isDefault: false,
};

export function SavedAddressesSection() {
  const {
    addresses,
    memberProfile,
    addAddress,
    updateAddress,
    removeAddress,
    setDefaultAddress,
  } = useAtelierStore();
  const { refreshScrollTrigger } = useSmoothScroll();

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<AddressInput>(EMPTY_ADDRESS_FORM);
  const [formError, setFormError] = useState<string | null>(null);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setDrawerOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [drawerOpen]);

  const openAddDrawer = () => {
    setEditingId(null);
    setForm({
      ...EMPTY_ADDRESS_FORM,
      fullName: memberProfile.fullName,
      phone: memberProfile.phone,
      isDefault: addresses.length === 0,
    });
    setFormError(null);
    setDrawerOpen(true);
  };

  const openEditDrawer = (address: SavedAddress) => {
    setEditingId(address.id);
    setForm({
      fullName: address.fullName,
      phone: address.phone,
      street: address.street,
      city: address.city,
      state: address.state,
      pinCode: address.pinCode,
      type: address.type,
      isDefault: address.isDefault,
    });
    setFormError(null);
    setDrawerOpen(true);
  };

  const handleFieldChange = <K extends keyof AddressInput>(
    field: K,
    value: AddressInput[K]
  ) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (formError) setFormError(null);
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    setFormError(null);

    const trimmed: AddressInput = {
      fullName: form.fullName.trim(),
      phone: form.phone.trim(),
      street: form.street.trim(),
      city: form.city.trim(),
      state: form.state.trim(),
      pinCode: form.pinCode.trim(),
      type: form.type,
      isDefault: form.isDefault,
    };

    if (trimmed.fullName.length < 2) {
      setFormError("Please enter the recipient's full name.");
      return;
    }
    if (trimmed.phone.replace(/\D/g, "").length < 7) {
      setFormError("Please enter a valid contact phone number.");
      return;
    }
    if (trimmed.street.length < 5) {
      setFormError("Please enter the full street address.");
      return;
    }
    if (!trimmed.city || !trimmed.state) {
      setFormError("Please enter both city and state.");
      return;
    }
    if (!/^\d{6}$/.test(trimmed.pinCode)) {
      setFormError("Please enter a valid 6-digit PIN code.");
      return;
    }

    if (editingId) {
      updateAddress(editingId, trimmed);
    } else {
      addAddress(trimmed);
    }

    setDrawerOpen(false);
    window.setTimeout(() => refreshScrollTrigger(), 100);
  };

  const handleRemove = (id: string) => {
    removeAddress(id);
    window.setTimeout(() => refreshScrollTrigger(), 100);
  };

  return (
    <section aria-labelledby="account-addresses-heading">
      {/* Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5">
        <div>
          <p className="text-[10px] font-sans uppercase tracking-[0.24em] text-[#C8A96A]">
            03 / DELIVERY LEDGER
          </p>
          <h2
            id="account-addresses-heading"
            className="mt-2 font-serif text-3xl sm:text-4xl font-normal tracking-[-0.01em] text-[#F3EFE6]"
          >
            Saved Addresses
          </h2>
          <p className="mt-2.5 text-sm font-light leading-relaxed text-[#9A9288]">
            Manage private courier destinations for numbered small-batch
            dispatches.
          </p>
        </div>

        <button
          type="button"
          onClick={openAddDrawer}
          className="self-start sm:self-auto shrink-0 rounded-none border border-[#F3EFE6]/25 px-5 py-3 text-[10px] font-sans uppercase tracking-[0.2em] text-[#F3EFE6] hover:border-[#C8A96A] hover:text-[#C8A96A] transition-colors cursor-pointer"
        >
          + ADD NEW ADDRESS
        </button>
      </div>

      {/* 2-Column Grid of Sharp 1px Hairline Frames */}
      {addresses.length === 0 ? (
        <div className="mt-10 border-y border-[#F3EFE6]/12 py-20">
          <p className="text-[10px] font-sans uppercase tracking-[0.22em] text-[#C8A96A]">
            NO ADDRESSES ON FILE
          </p>
          <h3 className="mt-3 font-serif text-3xl font-normal text-[#F3EFE6]">
            Add a delivery destination
          </h3>
          <p className="mt-2.5 max-w-md text-sm font-light leading-relaxed text-[#9A9288]">
            Inscribe your primary residence or studio address for faster atelier
            dispatch.
          </p>
          <button
            type="button"
            onClick={openAddDrawer}
            className="mt-8 rounded-none bg-[#F3EFE6] px-7 py-4 text-[11px] font-sans font-medium uppercase tracking-[0.2em] text-[#0D0B09] hover:bg-[#C8A96A] transition-colors cursor-pointer"
          >
            + ADD NEW ADDRESS
          </button>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          {addresses.map((address) => (
            <article
              key={address.id}
              className={`rounded-none border border-[#F3EFE6]/12 p-6 flex flex-col justify-between bg-transparent ${
                address.isDefault ? "border-t-2 border-t-[#C8A96A]" : ""
              }`}
            >
              <div>
                <div className="flex items-baseline justify-between gap-4">
                  <span className="text-[10px] font-sans uppercase tracking-[0.22em] text-[#9A9288]">
                    {address.type.toUpperCase()}
                  </span>
                  {address.isDefault && (
                    <span className="text-[10px] font-sans uppercase tracking-[0.22em] text-[#C8A96A]">
                      DEFAULT
                    </span>
                  )}
                </div>

                <h3 className="mt-4 font-serif text-xl font-normal text-[#F3EFE6]">
                  {address.fullName}
                </h3>

                <p className="mt-2.5 text-sm font-light leading-relaxed text-[#9A9288]">
                  {address.street}
                  <br />
                  {address.city}, {address.state} — {address.pinCode}
                </p>

                <p className="mt-3 text-xs font-sans tracking-[0.14em] text-[#9A9288] tabular-nums">
                  {address.phone}
                </p>
              </div>

              {/* Plain Uppercase Text Actions */}
              <div className="mt-6 pt-4 border-t border-[#F3EFE6]/10 flex flex-wrap items-center gap-6">
                <button
                  type="button"
                  onClick={() => openEditDrawer(address)}
                  className="text-[10px] font-sans uppercase tracking-[0.2em] text-[#F3EFE6] hover:text-[#C8A96A] transition-colors cursor-pointer"
                >
                  EDIT
                </button>

                {!address.isDefault && (
                  <button
                    type="button"
                    onClick={() => setDefaultAddress(address.id)}
                    className="text-[10px] font-sans uppercase tracking-[0.2em] text-[#C8A96A] hover:text-[#F3EFE6] transition-colors cursor-pointer"
                  >
                    SET AS DEFAULT
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => handleRemove(address.id)}
                  className="text-[10px] font-sans uppercase tracking-[0.2em] text-[#9A9288] hover:text-[#E3A5B0] transition-colors cursor-pointer"
                >
                  REMOVE
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Slide-Over Address Drawer */}
      {drawerOpen &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            className="fixed inset-0 z-[80] flex justify-end bg-[#0D0B09]/75 backdrop-blur-sm"
            onClick={() => setDrawerOpen(false)}
          >
            <aside
              role="dialog"
              aria-modal="true"
              aria-label={editingId ? "Edit Address" : "Add New Address"}
              onClick={(e) => e.stopPropagation()}
              data-lenis-prevent
              className="relative flex h-full w-full max-w-md flex-col justify-between border-l border-[#F3EFE6]/12 bg-[#161310] text-[#F3EFE6] overflow-y-auto"
            >
              <div>
                {/* Drawer Header */}
                <div className="flex items-center justify-between border-b border-[#F3EFE6]/10 px-7 py-6">
                  <div>
                    <p className="text-[10px] font-sans uppercase tracking-[0.22em] text-[#C8A96A]">
                      DELIVERY LEDGER
                    </p>
                    <h2 className="mt-1 font-serif text-2xl font-normal text-[#F3EFE6]">
                      {editingId ? "Edit Address" : "Add New Address"}
                    </h2>
                  </div>

                  <button
                    type="button"
                    onClick={() => setDrawerOpen(false)}
                    aria-label="Close address drawer"
                    className="p-2 border border-[#F3EFE6]/15 text-[#F3EFE6] hover:border-[#C8A96A] hover:text-[#C8A96A] transition-colors cursor-pointer"
                  >
                    <X className="h-4 w-4" strokeWidth={1.35} />
                  </button>
                </div>

                {/* Drawer Form */}
                <form
                  id="address-drawer-form"
                  onSubmit={handleSubmit}
                  noValidate
                  className="px-7 py-7 space-y-6"
                >
                  <HairlineInput
                    id="address-full-name"
                    label="FULL NAME"
                    type="text"
                    autoComplete="name"
                    value={form.fullName}
                    onChange={(e) =>
                      handleFieldChange("fullName", e.target.value)
                    }
                    placeholder="Anuj Mehta"
                  />

                  <HairlineInput
                    id="address-phone"
                    label="PHONE"
                    type="tel"
                    autoComplete="tel"
                    value={form.phone}
                    onChange={(e) => handleFieldChange("phone", e.target.value)}
                    placeholder="+91 98204 51290"
                  />

                  <HairlineInput
                    id="address-street"
                    label="STREET ADDRESS"
                    type="text"
                    autoComplete="street-address"
                    value={form.street}
                    onChange={(e) =>
                      handleFieldChange("street", e.target.value)
                    }
                    placeholder="Apartment, street, locality"
                  />

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <HairlineInput
                      id="address-city"
                      label="CITY"
                      type="text"
                      autoComplete="address-level2"
                      value={form.city}
                      onChange={(e) =>
                        handleFieldChange("city", e.target.value)
                      }
                      placeholder="Mumbai"
                    />

                    <HairlineInput
                      id="address-state"
                      label="STATE"
                      type="text"
                      autoComplete="address-level1"
                      value={form.state}
                      onChange={(e) =>
                        handleFieldChange("state", e.target.value)
                      }
                      placeholder="Maharashtra"
                    />
                  </div>

                  <HairlineInput
                    id="address-pin"
                    label="PIN CODE"
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    autoComplete="postal-code"
                    value={form.pinCode}
                    onChange={(e) =>
                      handleFieldChange(
                        "pinCode",
                        e.target.value.replace(/\D/g, "")
                      )
                    }
                    placeholder="400050"
                  />

                  {/* Address Type: Home / Work */}
                  <div>
                    <p
                      id="address-type-label"
                      className="text-[10px] font-sans uppercase tracking-[0.22em] text-[#9A9288]"
                    >
                      ADDRESS TYPE
                    </p>
                    <div
                      role="radiogroup"
                      aria-labelledby="address-type-label"
                      className="mt-3 grid grid-cols-2 gap-3"
                    >
                      {ADDRESS_TYPE_OPTIONS.map((typeOption: AddressType) => {
                        const selected = form.type === typeOption;
                        return (
                          <button
                            key={typeOption}
                            type="button"
                            role="radio"
                            aria-checked={selected}
                            onClick={() =>
                              handleFieldChange("type", typeOption)
                            }
                            className={`rounded-none border px-4 py-3 text-[11px] font-sans uppercase tracking-[0.2em] transition-colors cursor-pointer ${
                              selected
                                ? "border-[#C8A96A] bg-[#0D0B09] text-[#C8A96A]"
                                : "border-[#F3EFE6]/15 bg-transparent text-[#9A9288] hover:border-[#F3EFE6]/35 hover:text-[#F3EFE6]"
                            }`}
                          >
                            {typeOption}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="pt-1">
                    <AuthSquareCheckbox
                      id="address-default-check"
                      checked={form.isDefault}
                      onChange={(checked) =>
                        handleFieldChange("isDefault", checked)
                      }
                      label="Set as default delivery address"
                    />
                  </div>

                  {formError && (
                    <p
                      role="alert"
                      className="border-l border-[#C8A96A] pl-3 text-xs font-light text-[#E3A5B0]"
                    >
                      {formError}
                    </p>
                  )}
                </form>
              </div>

              {/* Sticky Drawer Footer */}
              <div className="sticky bottom-0 flex items-center justify-between gap-5 border-t border-[#F3EFE6]/10 bg-[#161310] px-7 py-5">
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  className="border-b border-transparent pb-0.5 text-[11px] font-sans uppercase tracking-[0.2em] text-[#9A9288] hover:border-[#F3EFE6]/50 hover:text-[#F3EFE6] transition-colors cursor-pointer"
                >
                  CANCEL
                </button>
                <button
                  type="submit"
                  form="address-drawer-form"
                  className="flex-1 rounded-none bg-[#F3EFE6] py-3.5 text-[11px] font-sans font-medium uppercase tracking-[0.2em] text-[#0D0B09] hover:bg-[#C8A96A] transition-colors cursor-pointer"
                >
                  {editingId ? "SAVE ADDRESS →" : "ADD ADDRESS →"}
                </button>
              </div>
            </aside>
          </div>,
          document.body
        )}
    </section>
  );
}
