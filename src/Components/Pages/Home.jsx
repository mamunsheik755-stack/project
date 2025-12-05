import React from "react";

const Home = () => {
  return (
    <div className="w-full">

      {/* ================= BEST SELLING SECTION ================= */}
      <section className="max-w-7xl mx-auto mt-12 px-4">
        <div className="flex justify-between items-center mb-5">
          <h2 className="text-2xl font-bold">Best Selling Products</h2>
          <button className="bg-red-500 text-white px-5 py-2 rounded">
            View All
          </button>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

          <div className="bg-white p-4 rounded-xl shadow hover:scale-105 duration-300">
            <img src="/images/Frame 605.png" className="w-full rounded mb-3" />
            <h3 className="text-sm">The north coat</h3>
            <p className="font-bold text-red-500">
              $260 <span className="text-gray-400 line-through">$360</span>
            </p>
          </div>

          <div className="bg-white p-4 rounded-xl shadow hover:scale-105 duration-300">
            <img src="/images/547953_9C2ST_8746_001_082_0000_Light-Gucci-Savoy-medium-duffle-bag 1.png" className="w-full rounded mb-3" />
            <h3 className="text-sm">Gucci duffle bag</h3>
            <p className="font-bold text-red-500">
              $960 <span className="text-gray-400 line-through">$1160</span>
            </p>
          </div>

          <div className="bg-white p-4 rounded-xl shadow hover:scale-105 duration-300">
            <img src="/images/Frame 610.png" className="w-full rounded mb-3" />
            <h3 className="text-sm">RGB liquid CPU Cooler</h3>
            <p className="font-bold text-red-500">
              $160 <span className="text-gray-400 line-through">$170</span>
            </p>
          </div>

          <div className="bg-white p-4 rounded-xl shadow hover:scale-105 duration-300">
            <img src="/images/sam-moghadam-khamseh-L_7MQsHl_aU-unsplash 1.png" className="w-full rounded mb-3" />
            <h3 className="text-sm">Small BookShelf</h3>
            <p className="font-bold text-red-500">
              $360 <span className="text-gray-400 line-through">$400</span>
            </p>
          </div>
        </div>
      </section>


      {/* ================= MUSIC EXPERIENCE BANNER ================= */}
      <section className="max-w-7xl mx-auto mt-20 px-4">
        <div className="bg-black rounded-2xl p-10 text-white flex flex-col md:flex-row justify-between items-center">

          {/* Text */}
          <div>
            <p className="text-green-400 mb-2">Categories</p>
            <h2 className="text-4xl font-bold leading-tight">Enhance Your Music Experience</h2>

            {/* Countdown */}
            <div className="flex gap-4 mt-6 mb-6">
              {["23", "05", "59", "35"].map((num, i) => (
                <div
                  key={i}
                  className="bg-white text-black w-16 h-16 flex flex-col justify-center items-center rounded-full shadow"
                >
                  <span className="font-bold text-lg">{num}</span>
                  <small className="text-xs opacity-70">
                    {["Hours", "Days", "Minutes", "Seconds"][i]}
                  </small>
                </div>
              ))}
            </div>

            <button className="bg-green-600 text-white px-6 py-2 rounded-lg">
              Buy Now!
            </button>
          </div>

          {/* Image */}
          <img src="/images/Frame 694.png" className="w-[350px] md:w-[420px] mt-6 md:mt-0" />
        </div>
      </section>


      {/* ================= EXPLORE PRODUCTS ================= */}
      <section className="max-w-7xl mx-auto mt-20 px-4">

        <h2 className="text-2xl font-bold mb-5">Explore Our Products</h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

          {/* 1 */}
          <div className="bg-white shadow p-4 rounded-xl hover:scale-105 duration-300">
            <img src="/images/Cart (1).png" className="w-full rounded mb-3" />
            <h3 className="text-sm">Breed Dry Dog Food</h3>
            <p className="text-red-500 font-bold">$100</p>
          </div>

          {/* 2 */}
          <div className="bg-white shadow p-4 rounded-xl hover:scale-105 duration-300">
            <img src="/images/Cart (2).png" className="w-full rounded mb-3" />
             <h3 className="text-sm">CANON EOS DSLR Camera</h3>
            <p className="text-red-500 font-bold">$360</p>
            <button className="bg-black text-white w-full py-1.5 rounded">
              Add To Cart
            </button>
          </div>

          {/* 3 */}
          <div className="bg-white shadow p-4 rounded-xl hover:scale-105 duration-300">
            <img src="/images/Cart.png" className="w-full rounded mb-3" />
             <h3 className="text-sm">ASUS FHD Gaming Laptop</h3>
            <p className="text-red-500 font-bold">$700</p>
          </div>

          {/* 4 */}
          <div className="bg-white shadow p-4 rounded-xl hover:scale-105 duration-300">
            <img src="/images/Cart.png" className="w-full rounded mb-3" />
            <h3 className="text-sm">ASUS FHD Gaming Laptop</h3>
            <p className="text-red-500 font-bold">$500</p>
          </div> 

          
          {/* 5*/}
          <div className="bg-white shadow p-4 rounded-xl hover:scale-105 duration-300">
            <img src="/images/Cart (3).png" className="w-full rounded mb-3" />
             <h3 className="text-sm">Kids Electric Car</h3>
            <p className="text-red-500 font-bold">$600</p>
          </div>

          
          {/* 6 */}
          <div className="bg-white shadow p-4 rounded-xl hover:scale-105 duration-300">
            <img src="/images/Cart (4).png" className="w-full rounded mb-3" />
            <h3 className="text-sm">Jr. Zoom Soccer Cleats</h3>
            <p className="text-red-500 font-bold">$1160</p>
          </div>

          
          {/* 7 */}
          <div className="bg-white shadow p-4 rounded-xl hover:scale-105 duration-300">
            <img src="/images/Cart (5).png" className="w-full rounded mb-3" />
            <h3 className="text-sm">GP11 Shooter USB Gamepad</h3>
            <p className="text-red-500 font-bold">$660</p>
          </div>

          
          {/* 8*/}
          <div className="bg-white shadow p-4 rounded-xl hover:scale-105 duration-300">
            <img src="/images/Cart (6).png" className="w-full rounded mb-3" />
            <h3 className="text-sm">Quilted Satin Jacket</h3>
            <p className="text-red-500 font-bold">$660</p>
          </div>

        </div>

        <div className="w-full flex justify-center mt-8">
          <button className="bg-red-500 text-white px-6 py-2 rounded">
            View All Products
          </button>
        </div>

      </section>


      {/* ================= NEW ARRIVAL ================= */}
      <section className="max-w-7xl mx-auto mt-24 px-4">
        <p className="text-red-500">Featured</p>
        <h2 className="text-3xl font-bold mb-8">New Arrival</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          {/* Left Big Card */}
          <div className="relative">
            <img src="/images/Frame 684.png" className="rounded-2xl w-full" />
            <div className="absolute bottom-5 left-5 text-white">
              <h3 className="text-xl font-bold">PlayStation 5</h3>
              <p className="text-sm opacity-80">Black and White Version</p>
              <button className="bg-white text-black px-4 py-1 rounded mt-2">
                Shop Now
              </button>
            </div>
          </div>

          {/* Middle Big Card */}
          <div className="relative">
            <img src="/images/Frame 738.png" className="rounded-2xl w-full" />
            <div className="absolute bottom-5 left-5 text-white">
              <h3 className="text-xl font-bold">Women's Collections</h3>
              <button className="bg-white text-black px-4 py-1 rounded mt-2">
                Shop Now
              </button>
            </div>
          </div>

          {/* Right 2 Small Items */}
          <div className="grid grid-cols-1 gap-6">
            <div className="relative">
              <img src="/images/Frame 738.png" className="rounded-2xl w-full" />
            
            </div>
          </div>

        </div>
      </section>

    </div>
  );
};

export default Home;
