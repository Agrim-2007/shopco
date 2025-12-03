import React from "react";
import { Star, CheckCircle } from "lucide-react";

const TestimonialCard = ({ name, review }) => {
  return (
    <div className="bg-white p-6 rounded-[20px] border border-gray-200 min-w-[300px] md:min-w-[400px]">
      <div className="flex text-black mb-3">
        {[...Array(5)].map((_, i) => (
          <Star key={i} size={20} fill="currentColor" />
        ))}
      </div>
      <div className="flex items-center gap-2 mb-3">
        <h4 className="font-bold text-lg">{name}</h4>
        <CheckCircle
          size={16}
          className="text-green-500 fill-green-500 text-white"
        />
      </div>
      <p className="text-gray-600 text-sm leading-relaxed">"{review}"</p>
    </div>
  );
};

const Testimonials = () => {
  const testimonials = [
    {
      name: "Sarah M.",
      rating: 5,
      review:
        "I'm blown away by the quality and style of the clothes I received from Shop.co. From casual wear to elegant dresses, every piece I've bought has exceeded my expectations.",
    },
    {
      name: "Alex K.",
      rating: 5,
      review:
        "Finding clothes that align with my personal style used to be a challenge until I discovered Shop.co. The range of options they offer is truly remarkable, catering to a variety of tastes and occasions.",
    },
    {
      name: "James L.",
      rating: 5,
      review:
        "As someone who's always on the lookout for unique fashion pieces, I'm thrilled to have stumbled upon Shop.co. The selection of clothes is not only diverse but also on-point with the latest trends.",
    },
  ];

  return (
    <section className="py-16 max-w-7xl mx-auto px-4 md:px-8">
      <div className="flex justify-between items-end mb-10">
        <h2 className="text-3xl md:text-5xl font-black uppercase">
          Our Happy Customers
        </h2>
        <div className="flex gap-2">{/* Arrows would go here */}</div>
      </div>
      <div className="flex gap-6 overflow-x-auto pb-8 scrollbar-hide">
        {testimonials.map((t, i) => (
          <TestimonialCard key={i} {...t} />
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
