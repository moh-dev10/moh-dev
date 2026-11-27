"use client";

import type { ServiceTranslation } from "@/data/translations";
import {
  MonitorSmartphone,
  ShoppingCart,
  Store,
  PanelsTopLeft,
  ServerCog,
  Gauge,
} from "lucide-react";

const serviceIcons: Record<string, typeof MonitorSmartphone> = {
  "business-websites": MonitorSmartphone,
  "ecommerce-websites": ShoppingCart,
  "wordpress-woocommerce": Store,
  "custom-react-applications": PanelsTopLeft,
  "full-stack-web-apps": ServerCog,
  "optimization-maintenance": Gauge,
};

type ServiceCardProps = {
  service: ServiceTranslation;
  index: number;
};

export default function ServiceCard({ service, index }: ServiceCardProps) {
  const Icon = serviceIcons[service.slug] || MonitorSmartphone;

  return (
    <article className="group flex min-h-[220px] flex-col rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 transition-colors duration-300 hover:border-[var(--accent)]/40 hover:bg-[var(--surface-muted)] md:p-6">
      {/* Top */}
      <div className="flex items-center justify-between">
        <span className="font-mono text-xs text-[var(--text-muted)] transition-colors duration-300 group-hover:text-[var(--accent)]">
          {String(index + 1).padStart(2, "0")}
        </span>

        <Icon
          aria-hidden="true"
          size={24}
          strokeWidth={1.5}
          className="text-[var(--text-secondary)] transition-colors duration-300 group-hover:text-[var(--accent)]"
        />
      </div>

      {/* Main content */}
      <div className="mt-5 flex flex-1 flex-col gap-2">
        <h3 className="font-heading text-xl font-bold tracking-tight text-[var(--foreground)] transition-colors duration-300">
          {service.title}
        </h3>

        <p className="text-sm font-medium text-[var(--accent)]">
          {service.tagline}
        </p>

        <p className="text-sm leading-6 text-[var(--text-secondary)] transition-colors duration-300 group-hover:text-[var(--foreground)]/85">
          {service.description}
        </p>

        {/* Bottom metadata */}
        <div className="mt-auto border-t border-[var(--border)] pt-4 transition-colors duration-300 group-hover:border-[var(--border-strong)]">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-[var(--foreground)] transition-colors duration-300">
              {service.duration}
            </p>

            <p className="text-sm font-semibold text-[var(--foreground)] transition-colors duration-300 font-mono">
              {service.startingPrice}
            </p>
          </div>
        </div>
      </div>
    </article>
  );
}