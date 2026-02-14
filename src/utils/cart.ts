// Helper functions untuk cart calculations

export interface CartItem {
  id: string;
  name: string;
  price: number;
  weight?: number; // dalam gram, optional
  quantity: number;
}

/**
 * Calculate total weight dari semua items di cart
 * @param cartItems - Array of cart items
 * @returns Total weight dalam gram
 */
export const calculateTotalWeight = (cartItems: CartItem[]): number => {
  return cartItems.reduce((total, item) => {
    const weight = item.weight || 0;
    return total + (weight * item.quantity);
  }, 0);
};

/**
 * Calculate subtotal (total harga produk tanpa ongkir)
 * @param cartItems - Array of cart items
 * @returns Subtotal dalam rupiah
 */
export const calculateSubtotal = (cartItems: CartItem[]): number => {
  return cartItems.reduce((total, item) => {
    return total + (item.price * item.quantity);
  }, 0);
};

/**
 * Calculate grand total (subtotal + shipping cost)
 * @param subtotal - Subtotal harga produk
 * @param shippingCost - Biaya ongkir
 * @returns Grand total dalam rupiah
 */
export const calculateGrandTotal = (subtotal: number, shippingCost: number): number => {
  return subtotal + shippingCost;
};

/**
 * Format weight untuk display (gram ke kg)
 * @param weightInGrams - Berat dalam gram
 * @returns String formatted berat (contoh: "5 kg" atau "500 gram")
 */
export const formatWeight = (weightInGrams: number): string => {
  if (weightInGrams >= 1000) {
    return `${(weightInGrams / 1000).toFixed(1)} kg`;
  }
  return `${weightInGrams} gram`;
};
