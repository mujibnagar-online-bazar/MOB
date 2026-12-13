import { products, shopInfo } from "../data/products";

export default function Home() {
  const wa = shopInfo.whatsapp;
  const waText = encodeURIComponent("আসসালামু আলাইকুম, আমি অর্ডার করতে চাই।");

  return (
    <main className="mx-auto max-w-3xl p-4 pb-20">
      <header className="mb-6 text-center mt-4">
        <h1 className="text-2xl font-bold text-green-700">{shopInfo.name}</h1>
        <p className="text-sm text-gray-600 mt-1">{shopInfo.address} • {shopInfo.hours}</p>
      </header>

      <div className="mb-6 flex gap-3">
        <a href={`tel:+${shopInfo.phone}`}
           className="flex-1 rounded-lg bg-blue-600 px-4 py-3 text-center font-semibold text-white shadow-md active:scale-95 transition">
          📞 কল করুন
        </a>
        <a href={`https://wa.me/${wa}?text=${waText}`} target="_blank" rel="noopener noreferrer"
           className="flex-1 rounded-lg bg-green-600 px-4 py-3 text-center font-semibold text-white shadow-md active:scale-95 transition">
          💬 হোয়াটসঅ্যাপ
        </a>
      </div>

      <h2 className="mb-3 text-lg font-bold text-gray-800 border-b pb-2">আমাদের পণ্যসমূহ</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        {products.map((p) => (
          <div key={p.id} className="rounded-xl border bg-white p-3 shadow-sm hover:shadow-md transition">
            <div className="mb-3 aspect-square overflow-hidden rounded-lg bg-gray-100">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.image} alt={p.name} className="h-full w-full object-cover" />
            </div>
            <h3 className="font-bold text-gray-800">{p.name}</h3>
            <p className="text-sm text-gray-500">{p.unit}</p>
            <p className="mt-1 font-bold text-green-700 text-lg">
              ৳{p.price}
              {p.oldPrice && (
                <span className="ml-2 text-sm font-normal text-gray-400 line-through">
                  ৳{p.oldPrice}
                </span>
              )}
            </p>
            <a href={`https://wa.me/${wa}?text=${encodeURIComponent(
                `আসসালামু আলাইকুম, আমি "${p.name}" অর্ডার করতে চাই।`
              )}`} target="_blank" rel="noopener noreferrer"
               className="mt-3 block rounded-lg bg-green-600 py-2 text-center text-sm font-semibold text-white active:scale-95 transition">
              অর্ডার করুন
            </a>
          </div>
        ))}
      </div>

      <footer className="mt-10 border-t pt-4 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} {shopInfo.name} • {shopInfo.phone}
      </footer>
    </main>
  );
}
