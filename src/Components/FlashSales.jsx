import ProductCard from "./ProductCard";

export const FlashSales = ({ products, addToCart }) => (
  <section className="py-10 max-w-6xl mx-auto">
    <h3 className="text-xl font-semibold mb-6">🔥 Flash Sales</h3>

    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
      {products.map((p) => (
        <ProductCard key={p.id} p={p} addToCart={addToCart} />
      ))}
    </div>
  </section>
);

export default FlashSales;