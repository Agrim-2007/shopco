import React from "react";
import { Mail, Twitter, Facebook, Instagram, Github } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-[#F0F0F0] pt-32 pb-8 px-4 md:px-8 relative mt-32">
      {/* Newsletter Box */}
      <div className="bg-black text-white rounded-[20px] p-8 md:p-12 max-w-7xl mx-auto absolute -top-24 left-4 right-4 md:left-8 md:right-8 flex flex-col md:flex-row justify-between items-center gap-8 shadow-xl">
        <h2 className="text-3xl md:text-4xl font-black uppercase max-w-lg leading-tight">
          Stay upto date about our latest offers
        </h2>
        <div className="w-full md:w-auto flex flex-col gap-3">
          <div className="relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 h-5 w-5" />
            <input
              type="email"
              placeholder="Enter your email address"
              className="w-full md:w-80 pl-12 pr-4 py-3 rounded-full text-black bg-white focus:outline-none placeholder-gray-400"
            />
          </div>
          <button className="w-full md:w-80 bg-white text-black font-medium py-3 rounded-full hover:bg-gray-100 transition-colors">
            Subscribe to Newsletter
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-16">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 mb-12 border-b border-gray-200 pb-12">
          <div className="md:col-span-1.5 space-y-6">
            <h3 className="text-3xl font-black tracking-tighter">SHOP.CO</h3>
            <p className="text-gray-600 text-sm leading-relaxed max-w-xs">
              We have clothes that suits your style and which you're proud to
              wear. From women to men.
            </p>
            <div className="flex gap-4">
              <div className="w-8 h-8 bg-white border border-gray-200 rounded-full flex items-center justify-center hover:bg-black hover:text-white hover:border-black transition-colors cursor-pointer">
                <Twitter size={14} />
              </div>
              <div className="w-8 h-8 bg-black text-white border border-black rounded-full flex items-center justify-center cursor-pointer">
                <Facebook size={14} />
              </div>
              <div className="w-8 h-8 bg-white border border-gray-200 rounded-full flex items-center justify-center hover:bg-black hover:text-white hover:border-black transition-colors cursor-pointer">
                <Instagram size={14} />
              </div>
              <div className="w-8 h-8 bg-white border border-gray-200 rounded-full flex items-center justify-center hover:bg-black hover:text-white hover:border-black transition-colors cursor-pointer">
                <Github size={14} />
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <h4 className="font-medium tracking-widest uppercase">Company</h4>
            <ul className="space-y-4 text-gray-600 text-sm">
              <li>
                <a href="#" className="hover:text-black">
                  About
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-black">
                  Features
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-black">
                  Works
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-black">
                  Career
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-6">
            <h4 className="font-medium tracking-widest uppercase">Help</h4>
            <ul className="space-y-4 text-gray-600 text-sm">
              <li>
                <a href="#" className="hover:text-black">
                  Customer Support
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-black">
                  Delivery Details
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-black">
                  Terms & Conditions
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-black">
                  Privacy Policy
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-6">
            <h4 className="font-medium tracking-widest uppercase">FAQ</h4>
            <ul className="space-y-4 text-gray-600 text-sm">
              <li>
                <a href="#" className="hover:text-black">
                  Account
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-black">
                  Manage Deliveries
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-black">
                  Orders
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-black">
                  Payments
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-6">
            <h4 className="font-medium tracking-widest uppercase">Resources</h4>
            <ul className="space-y-4 text-gray-600 text-sm">
              <li>
                <a href="#" className="hover:text-black">
                  Free eBooks
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-black">
                  Development Tutorial
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-black">
                  How to - Blog
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-black">
                  Youtube Playlist
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            Shop.co © 2000-2023, All Rights Reserved
          </p>
          <div className="flex gap-2">
            {/* Payment badges placeholders */}
            <div className="w-12 h-8 bg-white border border-gray-200 rounded flex items-center justify-center text-[10px] font-bold text-blue-600">
              Visa
            </div>
            <div className="w-12 h-8 bg-white border border-gray-200 rounded flex items-center justify-center text-[10px] font-bold text-red-500">
              Master
            </div>
            <div className="w-12 h-8 bg-white border border-gray-200 rounded flex items-center justify-center text-[10px] font-bold text-blue-400">
              PayPal
            </div>
            <div className="w-12 h-8 bg-white border border-gray-200 rounded flex items-center justify-center text-[10px] font-bold text-black">
              Apple
            </div>
            <div className="w-12 h-8 bg-white border border-gray-200 rounded flex items-center justify-center text-[10px] font-bold text-gray-600">
              G Pay
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
