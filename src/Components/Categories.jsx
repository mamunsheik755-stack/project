export const Categories = ({ categories }) => (
<section className="py-10 bg-gray-50">
<div className="max-w-6xl mx-auto">
<h3 className="text-xl font-semibold mb-6">Browse By Category</h3>
<div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
{categories.map((cat, i) => (
<div key={i} className="border rounded-2xl p-4 text-center bg-white hover:bg-red-100 cursor-pointer">
<div className="text-3xl mb-2">{cat.icon}</div>
<p className="font-medium">{cat.name}</p>
</div>
))}
</div>
</div>
</section>
);
export default Categories