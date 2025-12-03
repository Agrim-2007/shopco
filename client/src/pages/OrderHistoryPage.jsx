import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Breadcrumbs from "../components/Breadcrumbs";
import { getMyOrders } from "../api";

const OrderHistoryPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const { data } = await getMyOrders();
        setOrders(data);
      } catch (error) {
        console.error("Error fetching orders:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main className="max-w-7xl mx-auto px-4 md:px-8 py-6">
        <Breadcrumbs category="Orders" />
        <h1 className="text-3xl font-bold mb-8">Order History</h1>

        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-black"></div>
          </div>
        ) : orders.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-xl text-gray-500 mb-4">
              You have no orders yet.
            </p>
            <Link
              to="/"
              className="bg-black text-white px-8 py-3 rounded-full font-medium hover:bg-gray-800"
            >
              Start Shopping
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {orders.map((order) => (
              <div
                key={order.id}
                className="border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow"
              >
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4 gap-4">
                  <div>
                    <p className="text-sm text-gray-500">
                      Order #{order.id} •{" "}
                      {new Date(order.createdAt).toLocaleDateString()}
                    </p>
                    <p className="font-bold mt-1">
                      Status:{" "}
                      <span
                        className={`capitalize ${
                          order.status === "delivered"
                            ? "text-green-600"
                            : "text-blue-600"
                        }`}
                      >
                        {order.status}
                      </span>
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-500">Total Amount</p>
                    <p className="text-xl font-bold">${order.totalAmount}</p>
                  </div>
                </div>

                <div className="border-t border-gray-100 pt-4">
                  <div className="flex gap-4 overflow-x-auto pb-2">
                    {order.items.slice(0, 4).map((item) => (
                      <div
                        key={item.id}
                        className="flex-shrink-0 w-20 h-20 bg-gray-100 rounded-md overflow-hidden relative"
                      >
                        <img
                          src={item.product.image}
                          alt={item.product.name}
                          className="w-full h-full object-contain"
                        />
                        <span className="absolute bottom-0 right-0 bg-black text-white text-xs px-1.5 py-0.5 rounded-tl-md">
                          x{item.quantity}
                        </span>
                      </div>
                    ))}
                    {order.items.length > 4 && (
                      <div className="flex-shrink-0 w-20 h-20 bg-gray-50 rounded-md flex items-center justify-center text-gray-500 font-medium">
                        +{order.items.length - 4} more
                      </div>
                    )}
                  </div>
                </div>

                <div className="mt-4 flex justify-end">
                  <Link
                    to={`/orders/${order.id}`}
                    className="text-sm font-medium border border-gray-300 px-4 py-2 rounded-full hover:bg-gray-50"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default OrderHistoryPage;
