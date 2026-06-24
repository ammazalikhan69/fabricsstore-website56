import { useCartStore } from '@/store/cartStore';
import { X, Minus, Plus } from 'lucide-react';
import { Link } from 'wouter';

export function CartDrawer() {
  const { isOpen, closeCart, items, removeItem, updateQuantity, getTotal } = useCartStore();

  if (!isOpen) return null;

  return (
    <>
      <div 
        className="fixed inset-0 bg-black/40 z-50 transition-opacity"
        onClick={closeCart}
      />
      <div className="fixed top-0 right-0 h-full w-[400px] max-w-[90vw] bg-white z-50 shadow-2xl flex flex-col transform transition-transform duration-300 ease-in-out translate-x-0">
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="text-xl font-serif tracking-wide">Your Cart</h2>
          <button onClick={closeCart} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <X size={20} strokeWidth={1.5} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-6">
          {items.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center">
              <p className="text-muted-foreground mb-6">Your cart is empty.</p>
              <button 
                onClick={closeCart}
                className="bg-[#111] text-white px-8 py-3 tracking-widest uppercase text-sm font-medium hover:bg-black transition-colors"
              >
                Start Shopping
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div key={`${item.productId}-${item.variantId}`} className="flex gap-4 border-b border-gray-100 pb-6">
                <div className="w-20 h-20 bg-gray-50 flex-shrink-0">
                  <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start">
                      <h3 className="font-medium text-sm">{item.title}</h3>
                      <button onClick={() => removeItem(item.productId, item.variantId)} className="text-gray-400 hover:text-black">
                        <X size={16} />
                      </button>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">{item.colorName}</p>
                    <p className="text-sm mt-2">Rs. {item.price.toLocaleString()}.00</p>
                  </div>
                  <div className="flex items-center gap-4 mt-4">
                    <div className="flex items-center border border-border">
                      <button onClick={() => updateQuantity(item.productId, item.variantId, item.quantity - 1)} className="px-3 py-1 hover:bg-gray-50">
                        <Minus size={14} />
                      </button>
                      <span className="text-sm w-8 text-center">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.productId, item.variantId, item.quantity + 1)} className="px-3 py-1 hover:bg-gray-50">
                        <Plus size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="p-6 border-t border-border bg-gray-50">
            <div className="flex justify-between items-center mb-6">
              <span className="font-medium uppercase tracking-wider text-sm">Subtotal</span>
              <span className="font-serif text-xl">Rs. {getTotal().toLocaleString()}.00</span>
            </div>
            <p className="text-xs text-muted-foreground mb-6">Taxes and shipping calculated at checkout.</p>
            <Link href="/checkout" onClick={closeCart} className="block w-full text-center bg-[#111] text-white py-4 uppercase tracking-widest text-sm font-medium hover:bg-black transition-colors">
              Checkout &rarr;
            </Link>
          </div>
        )}
      </div>
    </>
  );
}
