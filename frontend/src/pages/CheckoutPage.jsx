import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CreditCard, Lock, Check, ArrowLeft, Package } from 'lucide-react';
import { useCart } from '../context/CartContext';

const CheckoutPage = () => {
  const { cartItems, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);

  const [shippingInfo, setShippingInfo] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    postalCode: '',
    country: 'France'
  });

  const [paymentInfo, setPaymentInfo] = useState({
    cardNumber: '',
    cardName: '',
    expiry: '',
    cvv: ''
  });

  const handleShippingChange = (e) => {
    setShippingInfo({ ...shippingInfo, [e.target.name]: e.target.value });
  };

  const handlePaymentChange = (e) => {
    setPaymentInfo({ ...paymentInfo, [e.target.name]: e.target.value });
  };

  const handleShippingSubmit = (e) => {
    e.preventDefault();
    setStep(2);
  };

  const handlePaymentSubmit = (e) => {
    e.preventDefault();
    setIsProcessing(true);
    
    // Mock Stripe payment processing
    setTimeout(() => {
      setIsProcessing(false);
      setOrderComplete(true);
      clearCart();
    }, 2000);
  };

  if (cartItems.length === 0 && !orderComplete) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] pt-28 pb-20 flex items-center justify-center">
        <div className="text-center">
          <Package size={64} className="mx-auto text-gray-600 mb-4" />
          <h2 className="text-2xl font-bold text-white mb-4">Votre panier est vide</h2>
          <button
            onClick={() => navigate('/')}
            className="px-6 py-3 bg-[#39ff14] text-black rounded-full font-semibold"
          >
            Retour à la boutique
          </button>
        </div>
      </div>
    );
  }

  if (orderComplete) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] pt-28 pb-20 flex items-center justify-center">
        <div className="max-w-md text-center">
          <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-[#39ff14]/20 flex items-center justify-center">
            <Check size={48} className="text-[#39ff14]" />
          </div>
          <h2 className="text-3xl font-bold text-white mb-4">Commande confirmée !</h2>
          <p className="text-gray-400 mb-6">
            Merci pour votre commande. Vous recevrez un email de confirmation sous peu.
          </p>
          <p className="text-[#39ff14] font-mono text-lg mb-8">
            Commande #FF-{Math.random().toString(36).substr(2, 9).toUpperCase()}
          </p>
          <button
            onClick={() => navigate('/')}
            className="px-8 py-4 bg-[#39ff14] text-black rounded-full font-bold hover:bg-[#39ff14]/80 transition-all"
          >
            Continuer les achats
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] pt-28 pb-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-gray-400 hover:text-[#39ff14] mb-8 transition-colors"
        >
          <ArrowLeft size={20} />
          Retour
        </button>

        {/* Progress Steps */}
        <div className="flex items-center justify-center mb-12">
          <div className="flex items-center">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${step >= 1 ? 'bg-[#39ff14] text-black' : 'bg-gray-700 text-gray-400'}`}>
              1
            </div>
            <span className={`ml-2 mr-8 font-semibold ${step >= 1 ? 'text-[#39ff14]' : 'text-gray-400'}`}>Livraison</span>
          </div>
          <div className={`w-24 h-1 ${step >= 2 ? 'bg-[#39ff14]' : 'bg-gray-700'}`} />
          <div className="flex items-center ml-8">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${step >= 2 ? 'bg-[#39ff14] text-black' : 'bg-gray-700 text-gray-400'}`}>
              2
            </div>
            <span className={`ml-2 font-semibold ${step >= 2 ? 'text-[#39ff14]' : 'text-gray-400'}`}>Paiement</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form Section */}
          <div className="lg:col-span-2">
            {step === 1 && (
              <div className="bg-[#1a1a1a] rounded-2xl p-8 border border-[#39ff14]/20">
                <h2 className="text-2xl font-bold text-white mb-6">Informations de livraison</h2>
                <form onSubmit={handleShippingSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-gray-400 text-sm mb-2">Prénom</label>
                      <input
                        type="text"
                        name="firstName"
                        value={shippingInfo.firstName}
                        onChange={handleShippingChange}
                        required
                        className="w-full px-4 py-3 bg-[#0a0a0a] border border-[#39ff14]/30 rounded-lg text-white focus:border-[#39ff14] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-400 text-sm mb-2">Nom</label>
                      <input
                        type="text"
                        name="lastName"
                        value={shippingInfo.lastName}
                        onChange={handleShippingChange}
                        required
                        className="w-full px-4 py-3 bg-[#0a0a0a] border border-[#39ff14]/30 rounded-lg text-white focus:border-[#39ff14] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-gray-400 text-sm mb-2">Email</label>
                      <input
                        type="email"
                        name="email"
                        value={shippingInfo.email}
                        onChange={handleShippingChange}
                        required
                        className="w-full px-4 py-3 bg-[#0a0a0a] border border-[#39ff14]/30 rounded-lg text-white focus:border-[#39ff14] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-400 text-sm mb-2">Téléphone</label>
                      <input
                        type="tel"
                        name="phone"
                        value={shippingInfo.phone}
                        onChange={handleShippingChange}
                        required
                        className="w-full px-4 py-3 bg-[#0a0a0a] border border-[#39ff14]/30 rounded-lg text-white focus:border-[#39ff14] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-gray-400 text-sm mb-2">Adresse</label>
                    <input
                      type="text"
                      name="address"
                      value={shippingInfo.address}
                      onChange={handleShippingChange}
                      required
                      className="w-full px-4 py-3 bg-[#0a0a0a] border border-[#39ff14]/30 rounded-lg text-white focus:border-[#39ff14] focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-gray-400 text-sm mb-2">Ville</label>
                      <input
                        type="text"
                        name="city"
                        value={shippingInfo.city}
                        onChange={handleShippingChange}
                        required
                        className="w-full px-4 py-3 bg-[#0a0a0a] border border-[#39ff14]/30 rounded-lg text-white focus:border-[#39ff14] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-400 text-sm mb-2">Code postal</label>
                      <input
                        type="text"
                        name="postalCode"
                        value={shippingInfo.postalCode}
                        onChange={handleShippingChange}
                        required
                        className="w-full px-4 py-3 bg-[#0a0a0a] border border-[#39ff14]/30 rounded-lg text-white focus:border-[#39ff14] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-400 text-sm mb-2">Pays</label>
                      <select
                        name="country"
                        value={shippingInfo.country}
                        onChange={handleShippingChange}
                        className="w-full px-4 py-3 bg-[#0a0a0a] border border-[#39ff14]/30 rounded-lg text-white focus:border-[#39ff14] focus:outline-none"
                      >
                        <option value="France">France</option>
                        <option value="Belgique">Belgique</option>
                        <option value="Suisse">Suisse</option>
                        <option value="Canada">Canada</option>
                      </select>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 bg-[#39ff14] text-black rounded-full font-bold text-lg hover:bg-[#39ff14]/80 transition-all"
                  >
                    Continuer vers le paiement
                  </button>
                </form>
              </div>
            )}

            {step === 2 && (
              <div className="bg-[#1a1a1a] rounded-2xl p-8 border border-[#39ff14]/20">
                <div className="flex items-center gap-2 mb-6">
                  <CreditCard className="text-[#39ff14]" size={28} />
                  <h2 className="text-2xl font-bold text-white">Paiement sécurisé</h2>
                  <Lock className="text-[#39ff14] ml-auto" size={20} />
                </div>

                {/* Stripe Mock Notice */}
                <div className="bg-[#39ff14]/10 border border-[#39ff14]/30 rounded-lg p-4 mb-6">
                  <p className="text-[#39ff14] text-sm">
                    <strong>Mode démo :</strong> Utilisez 4242 4242 4242 4242 pour tester
                  </p>
                </div>

                <form onSubmit={handlePaymentSubmit} className="space-y-6">
                  <div>
                    <label className="block text-gray-400 text-sm mb-2">Numéro de carte</label>
                    <input
                      type="text"
                      name="cardNumber"
                      value={paymentInfo.cardNumber}
                      onChange={handlePaymentChange}
                      placeholder="4242 4242 4242 4242"
                      required
                      maxLength={19}
                      className="w-full px-4 py-3 bg-[#0a0a0a] border border-[#39ff14]/30 rounded-lg text-white focus:border-[#39ff14] focus:outline-none font-mono"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-400 text-sm mb-2">Nom sur la carte</label>
                    <input
                      type="text"
                      name="cardName"
                      value={paymentInfo.cardName}
                      onChange={handlePaymentChange}
                      required
                      className="w-full px-4 py-3 bg-[#0a0a0a] border border-[#39ff14]/30 rounded-lg text-white focus:border-[#39ff14] focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-gray-400 text-sm mb-2">Expiration</label>
                      <input
                        type="text"
                        name="expiry"
                        value={paymentInfo.expiry}
                        onChange={handlePaymentChange}
                        placeholder="MM/AA"
                        required
                        maxLength={5}
                        className="w-full px-4 py-3 bg-[#0a0a0a] border border-[#39ff14]/30 rounded-lg text-white focus:border-[#39ff14] focus:outline-none font-mono"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-400 text-sm mb-2">CVV</label>
                      <input
                        type="text"
                        name="cvv"
                        value={paymentInfo.cvv}
                        onChange={handlePaymentChange}
                        placeholder="123"
                        required
                        maxLength={4}
                        className="w-full px-4 py-3 bg-[#0a0a0a] border border-[#39ff14]/30 rounded-lg text-white focus:border-[#39ff14] focus:outline-none font-mono"
                      />
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="flex-1 py-4 border border-[#39ff14] text-[#39ff14] rounded-full font-bold hover:bg-[#39ff14]/10 transition-all"
                    >
                      Retour
                    </button>
                    <button
                      type="submit"
                      disabled={isProcessing}
                      className="flex-1 py-4 bg-[#39ff14] text-black rounded-full font-bold text-lg hover:bg-[#39ff14]/80 transition-all disabled:opacity-50 flex items-center justify-center gap-2"
                    >
                      {isProcessing ? (
                        <>
                          <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin" />
                          Traitement...
                        </>
                      ) : (
                        <>Payer {cartTotal.toFixed(2)} €</>
                      )}
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-[#1a1a1a] rounded-2xl p-6 border border-[#39ff14]/20 sticky top-28">
              <h3 className="text-xl font-bold text-white mb-4">Résumé de la commande</h3>
              
              <div className="space-y-4 mb-6">
                {cartItems.map((item) => (
                  <div key={item.id} className="flex gap-3">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-16 h-16 object-cover rounded-lg"
                    />
                    <div className="flex-1">
                      <p className="text-white text-sm font-medium">{item.name}</p>
                      <p className="text-gray-400 text-xs">Quantité : {item.quantity}</p>
                      <p className="text-[#39ff14] font-semibold">
                        {(item.price * item.quantity).toFixed(2)} €
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t border-[#39ff14]/20 pt-4 space-y-2">
                <div className="flex justify-between text-gray-400">
                  <span>Sous-total</span>
                  <span>{cartTotal.toFixed(2)} €</span>
                </div>
                <div className="flex justify-between text-gray-400">
                  <span>Livraison</span>
                  <span className="text-[#39ff14]">Gratuite</span>
                </div>
                <div className="flex justify-between text-white font-bold text-lg pt-2 border-t border-[#39ff14]/20">
                  <span>Total</span>
                  <span className="text-[#39ff14]">{cartTotal.toFixed(2)} €</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
