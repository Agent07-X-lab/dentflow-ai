"use client";

import React from "react";
import { PricingTable } from "@clerk/nextjs";

class PricingTableErrorBoundary extends React.Component<
  { children: React.ReactNode; fallback: React.ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

export default function PricingTableSafe() {
  const billingEnabled = process.env.NEXT_PUBLIC_CLERK_BILLING_ENABLED === "true";

  if (!billingEnabled) {
    return (
      <div className="rounded-2xl border border-border bg-muted/20 p-6 text-sm text-muted-foreground">
        Billing is not enabled for this Clerk application yet. Enable Clerk Billing in your Clerk
        dashboard, then set <code className="font-mono">NEXT_PUBLIC_CLERK_BILLING_ENABLED=true</code>{" "}
        in <code className="font-mono">.env.local</code> and restart the dev server.
      </div>
    );
  }

  return (
    <PricingTableErrorBoundary
      fallback={
        <div className="rounded-2xl border border-border bg-muted/20 p-6 text-sm text-muted-foreground">
          Pricing is temporarily unavailable (Clerk Billing disabled or misconfigured).
        </div>
      }
    >
      <PricingTable />
    </PricingTableErrorBoundary>
  );
}

