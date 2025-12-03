import { Link } from "react-router-dom";
import formalImage from "../assets/formal.png";
import partyImage from "../assets/party.png";
const BrowseStyle = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 md:px-8 py-12">
      <div className="bg-[#F0F0F0] rounded-[40px] p-8 md:p-16">
        <h2 className="text-3xl md:text-5xl font-black text-center mb-12 uppercase">
          BROWSE BY DRESS STYLE
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Casual - Spans 1 column */}
          <Link
            to="/shop/casual"
            className="bg-white h-64 rounded-[20px] relative overflow-hidden group cursor-pointer md:col-span-1 block"
          >
            <img
              src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
              alt="Casual"
              className="absolute right-0 top-0 h-full w-full object-cover object-top group-hover:scale-110 transition-transform duration-500"
            />
          </Link>

          {/* Formal - Spans 2 columns */}
          <Link
            to="/shop/formal"
            className="bg-white h-64 rounded-[20px] relative overflow-hidden group cursor-pointer md:col-span-2 block"
          >
            <img
              src={formalImage}
              alt="Formal"
              className="absolute right-0 top-0 h-full w-full object-cover object-top group-hover:scale-110 transition-transform duration-500"
            />
          </Link>
          
          <Link
            to="/shop/party"
            className="bg-white h-64 rounded-[20px] relative overflow-hidden group cursor-pointer md:col-span-2 block"
          >
            <img
              src={partyImage}
              alt="Party"
              className="absolute right-0 top-0 h-full w-full object-cover object-top group-hover:scale-110 transition-transform duration-500"
            />
          </Link>

          {/* Gym - Spans 1 column */}
          <Link
            to="/shop/gym"
            className="bg-white h-64 rounded-[20px] relative overflow-hidden group cursor-pointer md:col-span-1 block"
          >
            <img
              src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
              alt="Gym"
              className="absolute right-0 top-0 h-full w-full object-cover object-top group-hover:scale-110 transition-transform duration-500"
            />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default BrowseStyle;
