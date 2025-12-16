import React from 'react';
import { X, Plus, Minus, Trash2, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';

const CartDrawer = () => {
  const {
    cartItems,
    isCartOpen,
    setIsCartOpen,
    removeFromCart,
    updateQuantity,
    cartTotal
  } = useCart();
  const navigate = useNavigate();

  const handleCheckout = () => {
    setIsCartOpen(false);
    navigate('/checkout');
  };

  if (!isCartOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black/70 z-50 transition-opacity"
        onClick={() => setIsCartOpen(false)}
      />

      {/* Drawer */}
      <div className="fixed right-0 top-0 h-full w-full max-w-md bg-[#0a0a0a] border-l border-[#39ff14]/30 z-50 flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-[#39ff14]/20">
          <h2 className="text-xl font-bold text-[#39ff14] neon-text-green flex items-center gap-2">
            <ShoppingBag size={24} />
            Votre Panier
          </h2>
          <button
            onClick={() => setIsCartOpen(false)}
            className="p-2 text-gray-400 hover:text-[#39ff14] transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-6">
          {cartItems.length === 0 ? (
            <div className="text-center py-12">
              <ShoppingBag size={64} className="mx-auto text-gray-600 mb-4" />
              <p className="text-gray-400">Votre panier est vide</p>
              <button
                onClick={() => setIsCartOpen(false)}
                className="mt-4 px-6 py-2 bg-[#39ff14] text-black rounded-full font-semibold hover:bg-[#39ff14]/80 transition-colors"
              >
                Continuer les achats
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-4 p-4 bg-[#1a1a1a] rounded-lg border border-[#39ff14]/10"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-20 h-20 object-cover rounded-lg"
                  />
                  <div className="flex-1">
                    <h3 className="text-white font-semibold text-sm mb-1">
                      {item.name}
                    </h3>
                    <p className="text-[#39ff14] font-bold">
                      {item.price.toFixed(2)} €
                    </p>
                    <div className="flex items-center gap-2 mt-2">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="w-7 h-7 rounded-full border border-[#39ff14]/50 flex items-center justify-center text-[#39ff14] hover:bg-[#39ff14]/20 transition-colors"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="text-white w-8 text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="w-7 h-7 rounded-full border border-[#39ff14]/50 flex items-center justify-center text-[#39ff14] hover:bg-[#39ff14]/20 transition-colors"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                  </div>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="self-start p-2 text-red-500 hover:text-red-400 transition-colors"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {cartItems.length > 0 && (
          <div className="p-6 border-t border-[#39ff14]/20">
            <div className="flex items-center justify-between mb-4">
              <span className="text-gray-400">Total</span>
              <span className="text-2xl font-bold text-[#39ff14] neon-text-green">
                {cartTotal.toFixed(2)} €
              </span>
            </div>
            <button
              onClick={handleCheckout}
              className="w-full py-4 bg-[#39ff14] text-black rounded-full font-bold text-lg hover:bg-[#39ff14]/80 transition-all transform hover:scale-[1.02]"
            >
              Passer la commande
            </button>
          </div>
        )}
      </div>
    </>
  );
};

export default CartDrawer;
