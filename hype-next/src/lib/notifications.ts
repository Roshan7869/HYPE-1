import "server-only";

export type NotificationEvent =
  | "outbid"
  | "consignmentSold"
  | "authenticationSuccess"
  | "payoutDispatched";

export interface OutbidData {
  product: string;
  amount: number;
}

export interface ConsignmentSoldData {
  product: string;
  amount: number;
  labelLink: string;
}

export interface AuthenticationSuccessData {
  product: string;
  carrier: string;
  awb: string;
}

export interface PayoutDispatchedData {
  amount: number;
  orderId: string;
  ref: string;
}

export type NotificationData =
  | OutbidData
  | ConsignmentSoldData
  | AuthenticationSuccessData
  | PayoutDispatchedData;

export const NOTIFICATION_TEMPLATES: Record<
  NotificationEvent,
  (data: NotificationData) => string
> = {
  outbid: (data) => {
    const d = data as OutbidData;
    return `You've been outbid on ${d.product}! Current bid is ₹${d.amount.toLocaleString("en-IN")}.`;
  },
  consignmentSold: (data) => {
    const d = data as ConsignmentSoldData;
    return `Your ${d.product} sold for ₹${d.amount.toLocaleString("en-IN")}. Print label: ${d.labelLink}`;
  },
  authenticationSuccess: (data) => {
    const d = data as AuthenticationSuccessData;
    return `Your ${d.product} passed verification. Shipped via ${d.carrier}, AWB: ${d.awb}.`;
  },
  payoutDispatched: (data) => {
    const d = data as PayoutDispatchedData;
    return `₹${d.amount.toLocaleString("en-IN")} transferred to your bank for Order ${d.orderId}. Ref: ${d.ref}.`;
  },
};

export function sendNotification(event: NotificationEvent, data: NotificationData): void {
  const template = NOTIFICATION_TEMPLATES[event];
  const message = template(data);

  if (process.env.NODE_ENV !== "production") {
    // Local mock until this is wired to email, push, or an in-app notification transport.
    console.info(`[HYPE Notification] ${event}: ${message}`);
  }
}
