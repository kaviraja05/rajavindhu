const BAG_KEY = 'BV_BAG';
const DELIVERY_KEY = 'BV_DELIVERY';

export function getBag() {
  if (typeof window === 'undefined') return [];
  try {
    return JSON.parse(sessionStorage.getItem(BAG_KEY) || localStorage.getItem(BAG_KEY) || '[]');
  } catch {
    return [];
  }
}

export function saveBag(items) {
  if (typeof window === 'undefined') return;
  const raw = JSON.stringify(items || []);
  try { sessionStorage.setItem(BAG_KEY, raw); } catch {}
  try { localStorage.setItem(BAG_KEY, raw); } catch {}
}

export function addToBag(product, qty = 1) {
  const bag = getBag();
  const id = product.SKU || product.Pid || product.PId || product.ProductCode || product.PName || product.Name;
  const idx = bag.findIndex((x) => (x.SKU || x.PId || x.ProductCode || x.Name) === id);
  if (idx >= 0) {
    bag[idx].Qty = Number(bag[idx].Qty || 1) + Number(qty || 1);
  } else {
    bag.push({
      PId: product.Pid || product.PId || '',
      SKU: product.SKU || product.ProductCode || '',
      Name: product.PName || product.ProductName || product.Name || 'Product',
      Price: Number(product.DP || product.SalePrice || product.MRP || product.Rate || product.Price || 0),
      GSTRate: Number(product.GSTRate || product.GST || 5),
      Image: product.BigImg || product.PrdImage || product.ImagePath || product.Image || '/Images/logo.jpg',
      Qty: Number(qty || 1)
    });
  }
  saveBag(bag);
  return bag;
}

export function getDelivery() {
  if (typeof window === 'undefined') return {};
  try {
    return JSON.parse(sessionStorage.getItem(DELIVERY_KEY) || localStorage.getItem(DELIVERY_KEY) || '{}');
  } catch {
    return {};
  }
}

export function saveDelivery(data) {
  if (typeof window === 'undefined') return;
  const raw = JSON.stringify(data || {});
  try { sessionStorage.setItem(DELIVERY_KEY, raw); } catch {}
  try { localStorage.setItem(DELIVERY_KEY, raw); } catch {}
}

export function calcTotals(bag) {
  const subTotal = (bag || []).reduce((sum, i) => sum + Number(i.Price || 0) * Number(i.Qty || 1), 0);
  const gst = (bag || []).reduce(
    (sum, i) => sum + (Number(i.Price || 0) * Number(i.Qty || 1) * Number(i.GSTRate || 5)) / 100,
    0
  );
  return {
    subTotal: Number(subTotal.toFixed(2)),
    gst: Number(gst.toFixed(2)),
    total: Number((subTotal + gst).toFixed(2))
  };
}
