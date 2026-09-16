'use client';

import { useState } from 'react';

interface Product {
  id: string;
  title: string;
  desc?: string;
  price: number;
}

export default function CheckoutForm({ product }: { product: Product }) {
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ text: string; isError: boolean } | null>(null);

  const formatKenyanPhone = (raw: string) => {
    let cleaned = raw.replace(/\D/g, '');
    if (cleaned.startsWith('0')) {
      cleaned = '254' + cleaned.slice(1);
    } else if (cleaned.startsWith('7') || cleaned.startsWith('1')) {
      cleaned = '254' + cleaned;
    }
    return cleaned;
  };

  const handlePay = async (e: React.FormEvent) => {
    e.preventDefault();
    const formattedPhone = formatKenyanPhone(phone);

    if (formattedPhone.length < 12) {
      setMessage({
        text: 'Please enter a valid Kenyan phone number (e.g., 0712345678 or 254712345678)',
        isError: true,
      });
      return;
    }

    setLoading(true);
    setMessage(null);

    try {
      const res = await fetch('/api/mpesa/stk', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: product.price,
          phone: formattedPhone,
          productId: product.id,
        }),
      });
      const data = await res.json();

      if (data.error) {
        setMessage({
          text: `Payment Notice: ${data.error}. (Ensure Safaricom Daraja credentials are configured in environment variables).`,
          isError: true,
        });
      } else {
        setMessage({
          text: '✅ STK Push prompt sent to your phone! Please enter your M-Pesa PIN to complete checkout.',
          isError: false,
        });
      }
    } catch (err: any) {
      setMessage({
        text: `Error connecting to payment gateway: ${err.message}`,
        isError: true,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-lg mx-auto bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-800 to-teal-900 text-white p-6">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-wider bg-white/10 px-2.5 py-1 rounded">
            Lipa Na M-Pesa
          </span>
          <span className="text-sm font-semibold">Instant Access</span>
        </div>
        <h1 className="text-2xl font-bold mt-2">M-Pesa Checkout</h1>
      </div>

      <div className="p-6 sm:p-8 space-y-6">
        {/* Order Summary */}
        <div className="p-4 bg-gray-50 rounded-xl border border-gray-200 space-y-2">
          <div className="flex justify-between items-start">
            <div>
              <h2 className="text-sm font-bold text-gray-900">{product.title}</h2>
              {product.desc && (
                <p className="text-xs text-gray-500 mt-0.5 line-clamp-2">{product.desc}</p>
              )}
            </div>
            <p className="text-lg font-extrabold text-blue-950 whitespace-nowrap ml-4">
              Ksh {product.price.toLocaleString()}
            </p>
          </div>
          <div className="text-[11px] text-gray-500 pt-2 border-t border-gray-200 flex justify-between">
            <span>Item: Digital PDF eBook</span>
            <span>Delivery: Immediate</span>
          </div>
        </div>

        {/* Payment Form */}
        <form onSubmit={handlePay} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
              M-Pesa Phone Number
            </label>
            <div className="relative">
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="07XXXXXXXX or 2547XXXXXXXX"
                required
                className="w-full px-4 py-3 text-sm font-semibold border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600 bg-white"
              />
            </div>
            <p className="text-[11px] text-gray-500 mt-1">
              Enter your Safaricom line. You will receive an instant PIN popup on your phone.
            </p>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 px-4 bg-emerald-700 hover:bg-emerald-800 disabled:opacity-50 text-white font-bold text-sm rounded-lg shadow-sm transition flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                <span>Sending STK Prompt...</span>
              </>
            ) : (
              <span>Pay Ksh {product.price.toLocaleString()} with M-Pesa</span>
            )}
          </button>
        </form>

        {/* Status Message */}
        {message && (
          <div
            className={`p-4 rounded-xl text-xs font-medium leading-relaxed ${
              message.isError
                ? 'bg-amber-50 text-amber-900 border border-amber-200'
                : 'bg-emerald-50 text-emerald-900 border border-emerald-200'
            }`}
          >
            {message.text}
          </div>
        )}

        {/* Security badges */}
        <div className="text-center pt-2 border-t border-gray-100 text-[11px] text-gray-400">
          🔒 Secure 256-bit encrypted Safaricom Daraja transaction.
        </div>
      </div>
    </div>
  );
}
