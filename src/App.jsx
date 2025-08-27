import React from "react";
import { useSelector, useDispatch } from "react-redux";

// Host'tan cart slice actions'larını import et
import { removeFromCart, decreaseQuantity, clearCart } from "host_app/cartSlice";

export default function CheckoutApp() {
  const dispatch = useDispatch();
  const { items, totalPrice, totalQuantity } = useSelector((state) => state.cart);

  const handleRemoveFromCart = (id) => {
    dispatch(removeFromCart(id));
  };

  const handleDecreaseQuantity = (id) => {
    dispatch(decreaseQuantity(id));
  };

  const handleClearCart = () => {
    dispatch(clearCart());
  };

  const handleCheckout = () => {
    // Ödeme işlemi simülasyonu
    alert(`Checkout completed! Total: $${totalPrice.toFixed(2)}`);
    dispatch(clearCart());
  };

  return (
    <div className="p-6 min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-6 p-4 bg-white rounded-lg shadow">
          <h3 className="text-2xl font-bold text-gray-800">
            Shopping Cart <span className="text-sm text-gray-500"></span>
          </h3>
          <div className="text-right">
            <p className="text-lg font-semibold text-gray-700">Items: {totalQuantity}</p>
            <p className="text-2xl font-bold text-green-600">
              Total: ${totalPrice.toFixed(2)}
            </p>
          </div>
        </div>

        {items.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-lg shadow">
            <div className="text-gray-400 text-6xl mb-4">🛒</div>
            <p className="text-gray-500 text-xl">Your cart is empty</p>
            <p className="text-gray-400 text-sm mt-2">Add some products to get started!</p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {items.map((item) => (
                <div key={item.id} className="bg-white border rounded-lg shadow-md hover:shadow-lg transition-shadow p-4 flex flex-col">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-48 object-contain mb-4 rounded"
                  />
                  <h4 className="font-bold text-gray-800 text-lg mb-2 flex-grow">{item.name}</h4>
                  <div className="text-center mb-4">
                    <p className="text-gray-600 text-lg">${item.price}</p>
                    <p className="text-sm text-gray-500">Quantity: {item.quantity}</p>
                    <p className="text-xl font-bold text-green-600 mt-2">
                      ${(item.price * item.quantity).toFixed(2)}
                    </p>
                  </div>

                  <div className="flex gap-2 mt-auto">
                    <button
                      onClick={() => handleDecreaseQuantity(item.id)}
                      className="flex-1 px-3 py-2 bg-orange-500 text-white rounded hover:bg-orange-600 transition disabled:opacity-50 disabled:cursor-not-allowed"
                      disabled={item.quantity <= 1}
                    >
                      − Decrease
                    </button>
                    <button
                      onClick={() => handleRemoveFromCart(item.id)}
                      className="flex-1 px-3 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition"
                    >
                      🗑 Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex flex-col sm:flex-row gap-4 justify-between items-center">
                <button
                  onClick={handleClearCart}
                  className="px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition font-semibold"
                >
                  Clear Cart
                </button>

                <div className="text-right">
                  <p className="text-lg text-gray-600">Total Amount:</p>
                  <p className="text-3xl font-bold text-green-600">${totalPrice.toFixed(2)}</p>
                </div>

                <button
                  onClick={handleCheckout}
                  className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-semibold text-lg"
                >
                  Checkout
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}