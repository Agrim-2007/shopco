import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Breadcrumbs from "../components/Breadcrumbs";
import { getOrder } from "../api";
import { ArrowLeft, Package, MapPin, CreditCard } from "lucide-react";

const OrderDetailPage = () => {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const { data } = await getOrder(id);
        setOrder(data);
      } catch (error) {
        console.error("Error fetching order:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchOrder();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex justify-center items-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-black"></div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="min-h-screen bg-white flex flex-col justify-center items-center">
        <p className="text-xl text-gray-500 mb-4">Order not found</p>
        <Link
          to="/orders"
          className="bg-black text-white px-6 py-2 rounded-full font-medium"
        >
          Back to Orders
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main className="max-w-7xl mx-auto px-4 md:px-8 py-6">
        <div className="mb-6">
          <Link
            to="/orders"
            className="inline-flex items-center gap-2 text-gray-600 hover:text-black mb-4"
          >
            <ArrowLeft size={20} />
            Back to Orders
          </Link>
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <h1 className="text-3xl font-bold">Order #{order.id}</h1>
            <div className="flex items-center gap-2">
              <span className="text-gray-500">Placed on:</span>
              <span className="font-medium">
                {new Date(order.createdAt).toLocaleDateString()}
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Order Items */}
          <div className="lg:col-span-2 space-y-6">
            <div className="border border-gray-200 rounded-xl p-6">
              <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                <Package size={24} />
                Order Items
              </h2>
              <div className="space-y-6">
                {order.items.map((item) => (
                  <div
                    key={item.id}
                    className="flex gap-4 border-b border-gray-100 last:border-0 pb-6 last:pb-0"
                  >
                    <div className="w-24 h-24 bg-gray-100 rounded-md overflow-hidden flex-shrink-0">
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="font-bold text-lg">
                            {item.product.name}
                          </h3>
                          <p className="text-gray-500 text-sm mt-1">
                            Size:{" "}
                            <span className="text-black">{item.size}</span>
                          </p>
                          <p className="text-gray-500 text-sm">
                            Color:{" "}
                            <span className="text-black">{item.color}</span>
                          </p>
                        </div>
                        <p className="font-bold text-lg">${item.price}</p>
                      </div>
                      <div className="mt-2 text-sm text-gray-500">
                        Qty: {item.quantity}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Order Summary & Status */}
          <div className="space-y-6">
            <div className="border border-gray-200 rounded-xl p-6">
              <h2 className="text-xl font-bold mb-4">Order Summary</h2>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-500">Subtotal</span>
                  <span className="font-medium">
                    ${order.totalAmount - 15} {/* Approximate subtotal */}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Delivery Fee</span>
                  <span className="font-medium">$15</span>
                </div>
                <div className="border-t border-gray-100 pt-3 flex justify-between text-lg font-bold">
                  <span>Total</span>
                  <span>${order.totalAmount}</span>
                </div>
              </div>
            </div>

            <div className="border border-gray-200 rounded-xl p-6">
              <h2 className="text-xl font-bold mb-4">Order Status</h2>
              <div className="flex items-center gap-3">
                <div
                  className={`w-3 h-3 rounded-full ${
                    order.status === "delivered"
                      ? "bg-green-500"
                      : "bg-blue-500"
                  }`}
                ></div>
                <span className="font-medium capitalize text-lg">
                  {order.status}
                </span>
              </div>
              <p className="text-gray-500 text-sm mt-2">
                {order.status === "pending"
                  ? "Your order is being processed."
                  : order.status === "shipped"
                  ? "Your order is on the way."
                  : "Your order has been delivered."}
              </p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default OrderDetailPage;
