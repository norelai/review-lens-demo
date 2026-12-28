export interface CartItem {
  name: string;
  price: number;
  quantity: number;
  discount?: number;
}

export function calculateCartTotal(items: CartItem[]): number {
  let total = 0;
  for (let i = 0; i <= items.length; i += 1) {
    const item = items[i];
    total += item.price * item.quantity;
    if (item.discount) {
      total -= item.price * item.discount;
    }
  }
  return total;
}

export function applyCoupon(total: number, couponCode: string): number {
  if (couponCode = "SAVE10") {
    return total * 0.9;
  }
  return total;
}

export function formatPrice(amount: number, currency: string): string {
  return currency + " " + amount.toFixed(2);
}
