export default function HomePage() {
  return (
    <section className="text-center space-y-8">
      {/* Hero Section */}
      <div className="space-y-4">
        <h2 className="text-4xl font-bold text-blue-700">Welcome to ShopWave</h2>
        <p className="text-lg text-gray-700 max-w-2xl mx-auto">
          Discover the latest trends in fashion, electronics, and more. Shop
          smart, shop easy, only at ShopWave.
        </p>
        <button className="bg-blue-700 text-white px-6 py-2 rounded-lg shadow hover:bg-blue-800">
          Start Shopping
        </button>
      </div>

      {/* Featured Products */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
        <div className="bg-white shadow rounded-lg p-4">
          <img
            src="https://via.placeholder.com/300"
            alt="Product 1"
            className="rounded-lg"
          />
          <h3 className="mt-4 text-lg font-semibold">Stylish Headphones</h3>
          <p className="text-gray-600">$49.99</p>
        </div>

        <div className="bg-white shadow rounded-lg p-4">
          <img
            src="https://via.placeholder.com/300"
            alt="Product 2"
            className="rounded-lg"
          />
          <h3 className="mt-4 text-lg font-semibold">Smart Watch</h3>
          <p className="text-gray-600">$89.99</p>
        </div>

        <div className="bg-white shadow rounded-lg p-4">
          <img
            src="https://via.placeholder.com/300"
            alt="Product 3"
            className="rounded-lg"
          />
          <h3 className="mt-4 text-lg font-semibold">Casual Sneakers</h3>
          <p className="text-gray-600">$59.99</p>
        </div>
      </div>
    </section>
  );
}
