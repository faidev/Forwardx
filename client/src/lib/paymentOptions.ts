import type { PaymentType } from "@shared/paymentMethods";
import { GM_PAY_NETWORKS, GM_PAY_NETWORK_SHORT_LABELS, type GmPayNetwork } from "@shared/paymentNetworks";

export type PaymentOption<M = any> = {
  /** Unique key of the dropdown entry: "alipay", "stripe", "usdt:tron", ... */
  key: string;
  value: PaymentType;
  label: string;
  network?: GmPayNetwork;
  method: M;
};

/** Expand the USDT method into one entry per enabled chain, e.g. "USDT (TRON)" and "USDT (Polygon)". */
export function expandPaymentMethods<M extends { value: PaymentType; label: string; networks?: readonly GmPayNetwork[] }>(methods: readonly M[]): PaymentOption<M>[] {
  return methods.flatMap((method): PaymentOption<M>[] => {
    if (method.value !== "usdt") return [{ key: method.value, value: method.value, label: method.label, method }];
    const networks = GM_PAY_NETWORKS.filter((network) => method.networks?.includes(network));
    if (networks.length === 0) return [{ key: method.value, value: method.value, label: method.label, method }];
    return networks.map((network) => ({
      key: `usdt:${network}`,
      value: method.value,
      label: `USDT (${GM_PAY_NETWORK_SHORT_LABELS[network]})`,
      network,
      method,
    }));
  });
}

export function resolvePaymentOption<M>(options: readonly PaymentOption<M>[], preferredKey?: string) {
  return options.find((option) => option.key === preferredKey) ?? options[0];
}
