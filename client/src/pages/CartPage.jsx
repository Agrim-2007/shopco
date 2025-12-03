import React from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Breadcrumbs from "../components/Breadcrumbs";
import CartItem from "../components/CartItem";
import OrderSummary from "../components/OrderSummary";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";

import { createOrder } from "../api"; // Import createOrder

const CartPage = () => {
  const { cartItems, removeFromCart, updateQuantity, getCartTotal, clearCart } =
    useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const subtotal = getCartTotal();
  const discount = Math.round(subtotal * 0.2); // 20% discount
  const deliveryFee = 15;
  const total = subtotal - discount + deliveryFee;

  const handleCheckout = async () => {
    if (!user) {
      navigate("/login");
      return;
    }

    try {
      const orderData = {
        items: cartItems,
        totalAmount: total, // Use the calculated total including delivery and discount
      };

      await createOrder(orderData);
      clearCart();
      alert("Order placed successfully!");
      navigate("/orders");
    } catch (error) {
      console.error("Checkout failed:", error);
      alert("Failed to place order. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main className="max-w-7xl mx-auto px-4 md:px-8 py-6">
        <Breadcrumbs category="Cart" />

        <h1 className="text-3xl md:text-4xl font-black uppercase mb-6">
          Your Cart
        </h1>

        {cartItems.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-xl text-gray-500 mb-4">Your cart is empty.</p>
            <button
              onClick={() => navigate("/")}
              className="bg-black text-white px-8 py-3 rounded-full font-medium hover:bg-gray-800"
            >
              Start Shopping
            </button>
          </div>
        ) : (
          <div className="flex flex-col lg:flex-row gap-8">
            <div className="flex-1 border border-gray-200 rounded-2xl p-4 sm:p-6">
              {cartItems.map((item, index) => (
                <CartItem
                  key={`${item.id}-${item.size}-${item.color}`}
                  {...item}
                  onRemove={() =>
                    removeFromCart(item.id, item.size, item.color)
                  }
                  onUpdateQuantity={(qty) =>
                    updateQuantity(item.id, item.size, item.color, qty)
                  }
                />
              ))}
            </div>

            <div className="w-full lg:w-[400px]">
              <OrderSummary
                subtotal={subtotal}
                discount={discount}
                deliveryFee={deliveryFee}
                total={total}
                onCheckout={handleCheckout}
              />
            </div>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default CartPage;
