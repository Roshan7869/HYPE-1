"use client";

import { useState } from "react";
import {
  AlertTriangle,
  Bell,
  Camera,
  Check,
  CreditCard,
  Eye,
  EyeOff,
  Lock,
  MapPin,
  Plus,
  ShieldCheck,
  Smartphone,
  Trash2,
  User,
} from "lucide-react";
import { AccountShell } from "@/components/account/account-shell";
import { PasswordStrengthMeter, getPasswordStrength } from "@/components/auth/password-strength";
import { ToastProvider, useToast } from "@/components/motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

const SETTINGS_SECTIONS = [
  { id: "profile", label: "Profile", icon: User },
  { id: "addresses", label: "Addresses", icon: MapPin },
  { id: "security", label: "Security", icon: Lock },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "payments", label: "Payments", icon: CreditCard },
  { id: "danger", label: "Account", icon: AlertTriangle },
] as const;

type SettingsSection = (typeof SETTINGS_SECTIONS)[number]["id"];

type Address = {
  id: string;
  label: string;
  name: string;
  line1: string;
  line2: string;
  city: string;
  state: string;
  pin: string;
  phone: string;
  isDefault: boolean;
};

type PaymentMethod = {
  id: string;
  type: "card" | "upi";
  label: string;
  detail: string;
  meta: string;
  isDefault: boolean;
};

const INITIAL_ADDRESSES: Address[] = [
  {
    id: "a1",
    label: "Home",
    name: "Roshan Khatri",
    line1: "123 MG Road, Near Central Mall",
    line2: "Fort",
    city: "Mumbai",
    state: "Maharashtra",
    pin: "400001",
    phone: "9876543210",
    isDefault: true,
  },
  {
    id: "a2",
    label: "Work",
    name: "Roshan Khatri",
    line1: "42 Hitech City",
    line2: "Madhapur",
    city: "Hyderabad",
    state: "Telangana",
    pin: "500081",
    phone: "9876543210",
    isDefault: false,
  },
];

const INITIAL_PAYMENTS: PaymentMethod[] = [
  {
    id: "p1",
    type: "card",
    label: "HDFC Bank Credit Card",
    detail: "•••• 4321",
    meta: "Expires 12/28",
    isDefault: true,
  },
  {
    id: "p2",
    type: "upi",
    label: "UPI",
    detail: "roshan@okhdfc",
    meta: "Verified",
    isDefault: false,
  },
];

export default function ProfilePage() {
  return (
    <ToastProvider>
      <ProfilePageInner />
    </ToastProvider>
  );
}

function ProfilePageInner() {
  const [section, setSection] = useState<SettingsSection>("profile");

  return (
    <AccountShell
      title="Account Settings"
      breadcrumb={[
        { label: "Home", href: "/" },
        { label: "Account" },
        { label: "Profile" },
      ]}
    >
      <div className="space-y-6">
        <AccountOverview />

        <div className="overflow-x-auto rounded-hype-lg border border-line bg-white p-1.5 shadow-sm">
          <div className="flex min-w-max gap-1" role="tablist" aria-label="Account settings sections">
            {SETTINGS_SECTIONS.map((item) => {
              const Icon = item.icon;
              const active = section === item.id;

              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-controls={`settings-${item.id}`}
                  onClick={() => setSection(item.id)}
                  className={cn(
                    "inline-flex h-10 items-center gap-2 rounded-md px-3 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/40",
                    active
                      ? "bg-ink text-white"
                      : "text-muted hover:bg-cream-2 hover:text-ink",
                  )}
                >
                  <Icon className="h-4 w-4" aria-hidden />
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        <div id={`settings-${section}`} role="tabpanel">
          {section === "profile" && <ProfileSection />}
          {section === "addresses" && <AddressesSection />}
          {section === "security" && <SecuritySection />}
          {section === "notifications" && <NotificationsSection />}
          {section === "payments" && <PaymentsSection />}
          {section === "danger" && <DangerSection />}
        </div>
      </div>
    </AccountShell>
  );
}

function AccountOverview() {
  return (
    <section className="rounded-hype-lg border border-line bg-white p-5 shadow-sm md:p-6">
      <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-4">
          <div className="relative flex h-20 w-20 items-center justify-center rounded-full bg-ink text-xl font-extrabold text-white">
            RK
            <button
              type="button"
              className="absolute -bottom-1 -right-1 flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-gold text-ink transition-transform active:scale-[0.97]"
              aria-label="Upload profile photo"
            >
              <Camera className="h-4 w-4" aria-hidden />
            </button>
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="font-disp text-xl font-extrabold tracking-tight text-ink">
                Roshan Khatri
              </h2>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-success-subtle px-2.5 py-1 text-xs font-bold uppercase tracking-[0.12em] text-success">
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden />
                Verified
              </span>
            </div>
            <p className="mt-1 text-sm text-muted">roshan@example.com · +91 98765 43210</p>
            <p className="mt-1 text-sm text-muted">Member since January 2026</p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-px overflow-hidden rounded-md border border-line bg-line text-center">
          <AccountMetric label="Orders" value="12" />
          <AccountMetric label="Bids" value="28" />
          <AccountMetric label="Saved" value="16" />
        </div>
      </div>
    </section>
  );
}

function ProfileSection() {
  const toast = useToast();
  const [phone, setPhone] = useState("9876543210");

  return (
    <SettingsCard
      title="Personal information"
      description="Keep your profile details accurate for invoices, shipping, and auction verification."
    >
      <form
        className="space-y-6"
        onSubmit={(event) => {
          event.preventDefault();
          toast("Profile details saved", "success");
        }}
      >
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <FormField label="Full name" htmlFor="name">
            <Input id="name" name="name" autoComplete="name" defaultValue="Roshan Khatri" required />
          </FormField>

          <FormField label="Email address" htmlFor="email" hint="Used for receipts and account recovery.">
            <div className="flex gap-2">
              <Input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                defaultValue="roshan@example.com"
                readOnly
                className="bg-cream-3"
              />
              <VerifiedBadge />
            </div>
          </FormField>

          <FormField label="Mobile number" htmlFor="phone" hint="Required for delivery and bid alerts.">
            <div className="flex gap-2">
              <span className="inline-flex h-11 w-[58px] flex-none items-center justify-center rounded-md border border-line bg-cream-3 text-sm font-bold text-ink">
                +91
              </span>
              <Input
                id="phone"
                name="phone"
                type="tel"
                inputMode="numeric"
                autoComplete="tel-national"
                value={phone}
                onChange={(event) => setPhone(event.target.value.replace(/\D/g, "").slice(0, 10))}
                pattern="[0-9]{10}"
                required
              />
              <VerifiedBadge />
            </div>
          </FormField>

          <FormField label="Date of birth" htmlFor="dob" hint="Used only for eligibility checks.">
            <Input id="dob" name="dob" type="date" defaultValue="2000-01-15" />
          </FormField>

          <FormField label="Gender" htmlFor="gender">
            <select
              id="gender"
              name="gender"
              defaultValue=""
              className="h-11 w-full rounded-md border border-line/70 bg-cream-2 px-4 text-base text-ink outline-none transition-colors hover:border-line-strong focus:border-gold/40 focus:ring-2 focus:ring-gold/40"
            >
              <option value="" disabled>
                Select gender
              </option>
              <option>Male</option>
              <option>Female</option>
              <option>Other</option>
              <option>Prefer not to say</option>
            </select>
          </FormField>
        </div>

        <FormActions>
          <Button type="submit" size="lg">
            Save Changes
          </Button>
        </FormActions>
      </form>
    </SettingsCard>
  );
}

function AddressesSection() {
  const toast = useToast();
  const [addresses, setAddresses] = useState(INITIAL_ADDRESSES);
  const [showForm, setShowForm] = useState(false);

  function setDefault(id: string) {
    setAddresses((items) => items.map((item) => ({ ...item, isDefault: item.id === id })));
    toast("Default address updated", "success");
  }

  function removeAddress(id: string) {
    setAddresses((items) => items.filter((item) => item.id !== id));
    toast("Address removed", "success");
  }

  return (
    <SettingsCard
      title="Saved addresses"
      description="Manage delivery addresses used during checkout."
      action={
        <Button type="button" size="sm" onClick={() => setShowForm((value) => !value)}>
          <Plus className="h-4 w-4" aria-hidden />
          {showForm ? "Close" : "Add Address"}
        </Button>
      }
    >
      <div className="space-y-4">
        {showForm && (
          <AddressForm
            onSubmit={(address) => {
              setAddresses((items) => [
                ...items.map((item) => ({ ...item, isDefault: address.isDefault ? false : item.isDefault })),
                address,
              ]);
              setShowForm(false);
              toast("Address added", "success");
            }}
          />
        )}

        <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
          {addresses.map((address) => (
            <AddressCard
              key={address.id}
              address={address}
              onDefault={() => setDefault(address.id)}
              onRemove={() => removeAddress(address.id)}
            />
          ))}
        </div>
      </div>
    </SettingsCard>
  );
}

function SecuritySection() {
  const toast = useToast();
  const [current, setCurrent] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const strength = getPasswordStrength(password);
  const canSubmit = current.length >= 8 && strength.score === 4 && password === confirm;

  return (
    <SettingsCard
      title="Password and security"
      description="Use a strong password and keep your account recovery details updated."
    >
      <form
        className="space-y-6"
        onSubmit={(event) => {
          event.preventDefault();
          if (!canSubmit) return;
          setCurrent("");
          setPassword("");
          setConfirm("");
          toast("Password updated", "success");
        }}
      >
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <FormField label="Current password" htmlFor="current-password">
            <Input
              id="current-password"
              type="password"
              autoComplete="current-password"
              value={current}
              onChange={(event) => setCurrent(event.target.value)}
              required
            />
          </FormField>

          <div className="hidden md:block" />

          <FormField label="New password" htmlFor="new-password">
            <div className="relative">
              <Input
                id="new-password"
                type={showPassword ? "text" : "password"}
                autoComplete="new-password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className="pr-12"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword((value) => !value)}
                className="absolute right-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-muted transition-colors hover:bg-cream-3 hover:text-ink"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
            <PasswordStrengthMeter password={password} />
          </FormField>

          <FormField
            label="Confirm new password"
            htmlFor="confirm-password"
            error={confirm && password !== confirm ? "Passwords do not match." : undefined}
          >
            <Input
              id="confirm-password"
              type="password"
              autoComplete="new-password"
              value={confirm}
              onChange={(event) => setConfirm(event.target.value)}
              required
            />
          </FormField>
        </div>

        <div className="rounded-md border border-line bg-cream-2 p-4">
          <div className="flex items-start gap-3">
            <ShieldCheck className="mt-0.5 h-5 w-5 text-success" aria-hidden />
            <div>
              <p className="text-sm font-bold text-ink">Two-step verification</p>
              <p className="mt-1 text-sm leading-relaxed text-muted">
                One-time passwords are sent to your verified mobile number for checkout,
                bid wins, and sensitive account changes.
              </p>
            </div>
          </div>
        </div>

        <FormActions>
          <Button type="submit" size="lg" disabled={!canSubmit}>
            Update Password
          </Button>
        </FormActions>
      </form>
    </SettingsCard>
  );
}

function NotificationsSection() {
  const toast = useToast();
  const [prefs, setPrefs] = useState({
    orders: true,
    bids: true,
    priceDrops: true,
    marketing: false,
    newsletter: false,
    sms: true,
  });

  const items = [
    { id: "orders", label: "Order updates", desc: "Shipping, delivery, returns, and refund updates." },
    { id: "bids", label: "Auction activity", desc: "Outbid alerts, auction wins, and payment reminders." },
    { id: "priceDrops", label: "Price drops", desc: "Saved items, watched lots, and market movement alerts." },
    { id: "marketing", label: "Promotions", desc: "Campaigns, offers, and limited-time marketplace updates." },
    { id: "newsletter", label: "Weekly edit", desc: "Curated drops, collecting guides, and culture stories." },
    { id: "sms", label: "Critical SMS", desc: "High-priority delivery, bid, and security messages." },
  ];

  return (
    <SettingsCard
      title="Notification preferences"
      description="Choose what HYPE can send you. Critical security and order messages always stay on."
    >
      <form
        onSubmit={(event) => {
          event.preventDefault();
          toast("Notification preferences saved", "success");
        }}
      >
        <div className="divide-y divide-line">
          {items.map((item) => {
            const checked = prefs[item.id as keyof typeof prefs];
            return (
              <label
                key={item.id}
                className="flex cursor-pointer items-center justify-between gap-5 py-4 first:pt-0 last:pb-0"
              >
                <span>
                  <span className="block text-base font-semibold text-ink">{item.label}</span>
                  <span className="mt-0.5 block text-sm leading-relaxed text-muted">{item.desc}</span>
                </span>
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() =>
                    setPrefs((currentPrefs) => ({
                      ...currentPrefs,
                      [item.id]: !checked,
                    }))
                  }
                  className="peer sr-only"
                />
                <span
                  className={cn(
                    "relative h-7 w-12 flex-none rounded-full transition-colors after:absolute after:left-0.5 after:top-0.5 after:h-6 after:w-6 after:rounded-full after:bg-white after:shadow-sm after:transition-transform peer-focus-visible:ring-2 peer-focus-visible:ring-gold/40",
                    checked ? "bg-ink after:translate-x-5" : "bg-line",
                  )}
                  aria-hidden
                />
              </label>
            );
          })}
        </div>

        <FormActions>
          <Button type="submit" size="lg">
            Save Preferences
          </Button>
        </FormActions>
      </form>
    </SettingsCard>
  );
}

function PaymentsSection() {
  const toast = useToast();
  const [methods, setMethods] = useState(INITIAL_PAYMENTS);

  function makeDefault(id: string) {
    setMethods((items) => items.map((item) => ({ ...item, isDefault: item.id === id })));
    toast("Default payment method updated", "success");
  }

  function removeMethod(id: string) {
    setMethods((items) => items.filter((item) => item.id !== id));
    toast("Payment method removed", "success");
  }

  return (
    <SettingsCard
      title="Payment methods"
      description="Manage cards and UPI IDs used for checkout and auction settlement."
      action={
        <Button
          type="button"
          size="sm"
          onClick={() => {
            const id = `p${Date.now()}`;
            setMethods((items) => [
              ...items,
              {
                id,
                type: "upi",
                label: "New UPI",
                detail: "buyer@upi",
                meta: "Pending verification",
                isDefault: false,
              },
            ]);
            toast("Payment method added for review", "success");
          }}
        >
          <Plus className="h-4 w-4" aria-hidden />
          Add Method
        </Button>
      }
    >
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        {methods.map((method) => (
          <PaymentMethodCard
            key={method.id}
            method={method}
            onDefault={() => makeDefault(method.id)}
            onRemove={() => removeMethod(method.id)}
          />
        ))}
      </div>
    </SettingsCard>
  );
}

function DangerSection() {
  const toast = useToast();
  const [confirm, setConfirm] = useState("");

  return (
    <SettingsCard
      title="Account controls"
      description="Deactivate temporarily or request permanent account deletion."
    >
      <div className="space-y-4">
        <div className="flex flex-col gap-4 rounded-md border border-warning/25 bg-warning-subtle p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-base font-bold text-ink">Deactivate account</p>
            <p className="mt-1 text-sm leading-relaxed text-muted">
              Hide your profile, pause selling activity, and stop non-critical notifications.
            </p>
          </div>
          <Button
            type="button"
            variant="outline"
            onClick={() => toast("Account deactivation requested", "success")}
          >
            Deactivate
          </Button>
        </div>

        <div className="rounded-md border border-error/25 bg-error/5 p-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
            <div>
              <p className="text-base font-bold text-ink">Delete account</p>
              <p className="mt-1 max-w-2xl text-sm leading-relaxed text-muted">
                This starts a permanent deletion request. Active orders, open disputes,
                and auction settlement records must be resolved before deletion.
              </p>
            </div>
            <Button
              type="button"
              className="bg-error hover:bg-error/90"
              disabled={confirm !== "DELETE"}
              onClick={() => toast("Deletion request submitted", "error")}
            >
              <Trash2 className="h-4 w-4" aria-hidden />
              Request Deletion
            </Button>
          </div>
          <FormField
            label="Type DELETE to confirm"
            htmlFor="delete-confirm"
            className="mt-5 max-w-sm"
          >
            <Input
              id="delete-confirm"
              value={confirm}
              onChange={(event) => setConfirm(event.target.value)}
              placeholder="DELETE"
            />
          </FormField>
        </div>
      </div>
    </SettingsCard>
  );
}

function SettingsCard({
  title,
  description,
  action,
  children,
}: {
  title: string;
  description?: string;
  action?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-hype-lg border border-line bg-white p-5 shadow-sm md:p-8">
      <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div>
          <h2 className="font-disp text-xl font-extrabold tracking-tight text-ink">{title}</h2>
          {description && <p className="mt-1 max-w-2xl text-sm leading-relaxed text-muted">{description}</p>}
        </div>
        {action}
      </div>
      {children}
    </section>
  );
}

function AddressForm({ onSubmit }: { onSubmit: (address: Address) => void }) {
  const [phone, setPhone] = useState("");
  const [isDefault, setIsDefault] = useState(false);

  return (
    <form
      className="rounded-md border border-line bg-cream-2 p-5"
      onSubmit={(event) => {
        event.preventDefault();
        const form = new FormData(event.currentTarget);
        onSubmit({
          id: `a${Date.now()}`,
          label: String(form.get("label") || "Address"),
          name: String(form.get("name") || ""),
          line1: String(form.get("line1") || ""),
          line2: String(form.get("line2") || ""),
          city: String(form.get("city") || ""),
          state: String(form.get("state") || ""),
          pin: String(form.get("pin") || ""),
          phone,
          isDefault,
        });
      }}
    >
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <FormField label="Address label" htmlFor="address-label">
          <Input id="address-label" name="label" placeholder="Home, Work, Studio" required />
        </FormField>
        <FormField label="Recipient name" htmlFor="address-name">
          <Input id="address-name" name="name" autoComplete="name" required />
        </FormField>
        <FormField label="Address line 1" htmlFor="address-line1">
          <Input id="address-line1" name="line1" autoComplete="address-line1" required />
        </FormField>
        <FormField label="Address line 2" htmlFor="address-line2">
          <Input id="address-line2" name="line2" autoComplete="address-line2" />
        </FormField>
        <FormField label="City" htmlFor="address-city">
          <Input id="address-city" name="city" autoComplete="address-level2" required />
        </FormField>
        <FormField label="State" htmlFor="address-state">
          <Input id="address-state" name="state" autoComplete="address-level1" required />
        </FormField>
        <FormField label="PIN code" htmlFor="address-pin">
          <Input id="address-pin" name="pin" inputMode="numeric" pattern="[0-9]{6}" maxLength={6} required />
        </FormField>
        <FormField label="Mobile number" htmlFor="address-phone">
          <Input
            id="address-phone"
            inputMode="numeric"
            value={phone}
            onChange={(event) => setPhone(event.target.value.replace(/\D/g, "").slice(0, 10))}
            pattern="[0-9]{10}"
            required
          />
        </FormField>
      </div>

      <label className="mt-4 flex cursor-pointer items-center gap-3 text-sm font-semibold text-ink">
        <input
          type="checkbox"
          checked={isDefault}
          onChange={(event) => setIsDefault(event.target.checked)}
          className="h-4 w-4 rounded border-line text-ink focus:ring-gold/40"
        />
        Use as default delivery address
      </label>

      <FormActions>
        <Button type="submit" size="lg">
          Save Address
        </Button>
      </FormActions>
    </form>
  );
}

function AddressCard({
  address,
  onDefault,
  onRemove,
}: {
  address: Address;
  onDefault: () => void;
  onRemove: () => void;
}) {
  return (
    <article className="rounded-md border border-line bg-cream-2 p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-base font-bold text-ink">{address.label}</h3>
            {address.isDefault && (
              <span className="rounded-full bg-ink px-2 py-0.5 text-xs font-bold text-white">
                Default
              </span>
            )}
          </div>
          <p className="mt-3 text-sm font-semibold text-ink">{address.name}</p>
          <p className="mt-1 text-sm leading-relaxed text-muted">
            {address.line1}
            {address.line2 ? `, ${address.line2}` : ""}
            <br />
            {address.city}, {address.state} - {address.pin}
          </p>
          <p className="mt-1 text-sm text-muted">+91 {address.phone}</p>
        </div>
        <MapPin className="h-5 w-5 flex-none text-muted" aria-hidden />
      </div>
      <div className="mt-5 flex flex-wrap gap-2">
        <Button type="button" variant="outline" size="sm" disabled={address.isDefault} onClick={onDefault}>
          Set Default
        </Button>
        <Button type="button" variant="outline" size="sm">
          Edit
        </Button>
        <button
          type="button"
          onClick={onRemove}
          className="inline-flex h-9 items-center rounded-full px-4 text-xs font-bold uppercase tracking-button text-error transition-colors hover:bg-error/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-error/30"
        >
          Remove
        </button>
      </div>
    </article>
  );
}

function PaymentMethodCard({
  method,
  onDefault,
  onRemove,
}: {
  method: PaymentMethod;
  onDefault: () => void;
  onRemove: () => void;
}) {
  const Icon = method.type === "card" ? CreditCard : Smartphone;

  return (
    <article className="rounded-md border border-line bg-cream-2 p-5">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-start gap-4">
          <div className="flex h-11 w-11 flex-none items-center justify-center rounded-full bg-ink text-white">
            <Icon className="h-5 w-5" aria-hidden />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-base font-bold text-ink">{method.label}</h3>
              {method.isDefault && (
                <span className="rounded-full bg-ink px-2 py-0.5 text-xs font-bold text-white">
                  Default
                </span>
              )}
            </div>
            <p className="mt-1 text-sm font-semibold text-ink">{method.detail}</p>
            <p className="mt-1 text-sm text-muted">{method.meta}</p>
          </div>
        </div>
        {method.meta === "Verified" && <VerifiedBadge />}
      </div>
      <div className="mt-5 flex flex-wrap gap-2">
        <Button type="button" variant="outline" size="sm" disabled={method.isDefault} onClick={onDefault}>
          Set Default
        </Button>
        <button
          type="button"
          onClick={onRemove}
          className="inline-flex h-9 items-center rounded-full px-4 text-xs font-bold uppercase tracking-button text-error transition-colors hover:bg-error/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-error/30"
        >
          Remove
        </button>
      </div>
    </article>
  );
}

function FormField({
  label,
  htmlFor,
  hint,
  error,
  className,
  children,
}: {
  label: string;
  htmlFor: string;
  hint?: string;
  error?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={className}>
      <label htmlFor={htmlFor} className="mb-1.5 block text-xs font-bold uppercase tracking-[0.16em] text-muted">
        {label}
      </label>
      {children}
      {hint && (
        <p className="mt-1.5 text-xs leading-relaxed text-muted">
          {hint}
        </p>
      )}
      {error && (
        <p className="mt-1.5 text-xs font-semibold text-error" aria-live="polite">
          {error}
        </p>
      )}
    </div>
  );
}

function FormActions({ children }: { children: React.ReactNode }) {
  return <div className="flex justify-end border-t border-line pt-6">{children}</div>;
}

function AccountMetric({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-cream-2 px-5 py-3">
      <p className="font-disp text-xl font-extrabold leading-none text-ink">{value}</p>
      <p className="mt-1 text-2xs font-bold uppercase tracking-[0.16em] text-muted">{label}</p>
    </div>
  );
}

function VerifiedBadge() {
  return (
    <span className="inline-flex h-11 flex-none items-center gap-1.5 rounded-md bg-success-subtle px-3 text-xs font-bold uppercase tracking-[0.12em] text-success">
      <Check className="h-3.5 w-3.5" aria-hidden />
      Verified
    </span>
  );
}
