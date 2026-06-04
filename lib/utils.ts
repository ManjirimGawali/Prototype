import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
}

export function generateWhatsAppOrderMessage(
  items: { name: string; quantity: number; price: number }[],
  total: number,
  customerName?: string,
  phone?: string
): string {
  const itemsList = items
    .map((item) => `${item.quantity} x ${item.name}`)
    .join("\n");

  return `Hello,

I would like to place an order.

*Items:*
${itemsList}

*Total Amount:* ${formatPrice(total)}

*Customer Name:* ${customerName || "_____________"}
*Phone Number:* ${phone || "_____________"}

Please confirm my order.`;
}

export function generateWhatsAppReservationMessage(data: {
  name: string;
  phone: string;
  date: string;
  time: string;
  guests: string;
  occasion: string;
  specialRequests: string;
}): string {
  return `Hello,

I would like to reserve a table.

*Name:* ${data.name}
*Phone:* ${data.phone}
*Date:* ${data.date}
*Time:* ${data.time}
*Guests:* ${data.guests}
*Occasion:* ${data.occasion || "None"}
*Special Requests:* ${data.specialRequests || "None"}

Please confirm availability.`;
}

export function openWhatsApp(message: string, phoneNumber = "918855053985") {
  const encoded = encodeURIComponent(message);
  window.open(`https://wa.me/${phoneNumber}?text=${encoded}`, "_blank");
}
