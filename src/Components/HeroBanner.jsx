
export const HeroBanner = () => (
  <section className="bg-gray-100 text-center py-10">
    <div className="max-w-7xl mx-auto mt-6 px-4 grid grid-cols-4 gap-6">

      {/* -------------- LEFT SIDE CATEGORY LIST -------------- */}
      <div className="col-span-1 border-r pr-4">
        <ul className="space-y-4 text-gray-700 text-lg">

          <li className="cursor-pointer hover:text-black">Women’s Fashion</li>
          <li className="cursor-pointer hover:text-black">Men’s Fashion</li>
          <li className="cursor-pointer hover:text-black">Electronics</li>
          <li className="cursor-pointer hover:text-black">Home & Lifestyle</li>
          <li className="cursor-pointer hover:text-black">Medicine</li>
          <li className="cursor-pointer hover:text-black">Sports & Outdoor</li>
          <li className="cursor-pointer hover:text-black">Baby’s & Toys</li>
          <li className="cursor-pointer hover:text-black">Groceries & Pets</li>
          <li className="cursor-pointer hover:text-black">Health & Beauty</li>

        </ul>
      </div>

      {/* -------------- RIGHT SIDE HERO BANNER -------------- */}
      <div className="col-span-3">
        <div className="bg-black rounded-xl p-6 text-white flex justify-between items-center">

          {/* Text part */}

          <div>
            <p className="text-sm opacity-80">Apple iPhone 14 Series</p>
            <h2 className="text-4xl font-bold mt-2">Up to 10% Off Voucher</h2>

            <button className="mt-4 bg-white text-black py-2 px-4 rounded">
              Shop Now
            </button>
          </div>

          {/* Image */}
          <img
            src="public/images/hero_endframe__cvklg0xk3w6e_large 2.png"
            className="w-[450px] rounded-lg"
            alt="iPhone"
          />
        </div>
      </div>

    </div>

  </section>
);

export default HeroBanner;
