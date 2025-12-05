import { Star } from "lucide-react";

const ProductCard = ({ p, addToCart }) => {
  return (
    <div className="border rounded-2xl p-4 text-center hover:shadow-lg transition">
      <img src={p.img} alt={p.name} className="h-32 object-contain mx-auto mb-3" />

      <h4 className="font-medium">{p.name}</h4>

      <p className="text-red-500 font-semibold">
        ${p.price}
        <span className="line-through text-gray-400 ml-2">${p.oldPrice}</span>
      </p>

      <div className="flex justify-center text-yellow-400 mb-2">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            size={14}
            fill={i < Math.round(p.rating) ? "gold" : "none"}
          />
        ))}
      </div>

      <button
        onClick={() => addToCart(p)}
        className="w-full mt-2 px-3 py-2 bg-red-500 text-white rounded hover:bg-red-600"
      >
        Add to Cart
      </button>
    </div>
  );
};

export default ProductCard;
