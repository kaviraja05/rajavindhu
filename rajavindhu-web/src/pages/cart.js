import Head from 'next/head';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import StoreHeader from '../components/StoreHeader';
import StoreFooter from '../components/StoreFooter';
import { calcTotals, getBag, saveBag } from '../lib/cart';

export default function CartPage() {
  const router = useRouter();
  const [bag, setBag] = useState([]);

  useEffect(() => {
    setBag(getBag());
  }, []);

  const updateQty = (idx, delta) => {
    const next = bag.map((item, i) =>
      i === idx ? { ...item, Qty: Math.max(1, Number(item.Qty || 1) + delta) } : item
    );
    setBag(next);
    saveBag(next);
    window.dispatchEvent(new Event('rv-cart-updated'));
  };

  const removeItem = (idx) => {
    const next = bag.filter((_, i) => i !== idx);
    setBag(next);
    saveBag(next);
    window.dispatchEvent(new Event('rv-cart-updated'));
  };

  const totals = calcTotals(bag);

  return (
    <div style={{ minHeight: '100vh', background: 'var(--rv-green, #061b10)', color: 'var(--rv-cream, #f6eedb)' }}>
      <Head>
        <title>Shopping Cart — RajaVindhu</title>
      </Head>

      <StoreHeader activePage="cart" />

      <main className="container py-5">
        <h2 className="fw-bold mb-4" style={{ color: 'var(--rv-gold-2, #e6c86a)' }}>Shopping Cart</h2>

        {!bag.length ? (
          <div className="p-5 text-center rounded-3" style={{ background: 'var(--rv-surface, #0c2b1a)' }}>
            <p className="mb-3">Your cart is empty.</p>
            <Link href="/products" className="btn btn-warning fw-semibold">
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="row g-4">
            <div className="col-lg-8">
              <div className="table-responsive rounded-3 p-3" style={{ background: 'var(--rv-surface, #0c2b1a)' }}>
                <table className="table table-dark table-borderless align-middle mb-0">
                  <thead>
                    <tr className="text-warning">
                      <th>Product</th>
                      <th>Price</th>
                      <th>Qty</th>
                      <th>Total</th>
                      <th></th>
                    </tr>
                  </thead>
                  <tbody>
                    {bag.map((item, idx) => (
                      <tr key={idx}>
                        <td>{item.Name}</td>
                        <td>₹{Number(item.Price || 0).toFixed(2)}</td>
                        <td>
                          <div className="btn-group btn-group-sm">
                            <button type="button" className="btn btn-outline-warning" onClick={() => updateQty(idx, -1)}>-</button>
                            <span className="btn btn-dark disabled">{item.Qty}</span>
                            <button type="button" className="btn btn-outline-warning" onClick={() => updateQty(idx, 1)}>+</button>
                          </div>
                        </td>
                        <td>₹{(Number(item.Price || 0) * Number(item.Qty || 1)).toFixed(2)}</td>
                        <td>
                          <button type="button" className="btn btn-sm btn-outline-danger" onClick={() => removeItem(idx)}>
                            <i className="fa fa-trash" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="col-lg-4">
              <div className="p-4 rounded-3" style={{ background: 'var(--rv-surface, #0c2b1a)', border: '1px solid rgba(201,163,58,0.3)' }}>
                <h5 className="mb-3" style={{ color: 'var(--rv-gold-2, #e6c86a)' }}>Order Summary</h5>
                <div className="d-flex justify-content-between mb-2">
                  <span>Subtotal</span>
                  <span>₹{totals.subTotal.toFixed(2)}</span>
                </div>
                <div className="d-flex justify-content-between mb-2">
                  <span>GST</span>
                  <span>₹{totals.gst.toFixed(2)}</span>
                </div>
                <hr />
                <div className="d-flex justify-content-between fw-bold fs-5 mb-4">
                  <span>Total Payable</span>
                  <span style={{ color: 'var(--rv-gold-2, #e6c86a)' }}>₹{totals.total.toFixed(2)}</span>
                </div>
                <button
                  type="button"
                  onClick={() => router.push('/delivery')}
                  className="btn w-100 fw-bold mb-2"
                  style={{ background: 'var(--rv-gold, #c9a33a)', color: '#102014' }}
                >
                  Proceed to Checkout
                </button>
                <Link href="/products" className="btn btn-outline-warning w-100">
                  Continue Shopping
                </Link>
              </div>
            </div>
          </div>
        )}
      </main>

      <StoreFooter />
    </div>
  );
}
