// lib/cartHelpers.ts
import Product from "@/models/NewProduct";
import Variant from "@/models/NewVariant";

export const getLivePrice = async (productId: string, variantId?: string, isIndia = true) => {
  const priceField = isIndia ? 'price' : 'priceOverseas';
  const basePriceField = isIndia ? 'basePrice' : 'basePriceOverseas';

  if (variantId) {
    const variant = await Variant.findById(variantId);
    if (!variant) return 0;

    const p = variant[priceField];
    return p ? (p.sale || p.regular) : 0;
  }

  const product = await Product.findById(productId);
  if (!product) return 0;

  const bp = product[basePriceField];
  return bp ? (bp.sale || bp.regular) : 0;
};
