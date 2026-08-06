import Card from "@/components/Card";
import Image from "next/image";
import Link from "next/link";

const merch = [
  {
    id: "1",
    title: "PesaSharp Classic Tee",
    price: "Ksh 1,500",
    img: "/merch/1.png",
    url: "/api/affiliate/jumia",
  },
  {
    id: "2",
    title: "PesaSharp Classic Tee",
    price: "Ksh 1,500",
    img: "/merch/2.png",
    url: "/api/affiliate/jumia",
  },
  {
    id: "3",
    title: "PesaSharp Classic Tee",
    price: "Ksh 1,500",
    img: "/merch/3.png",
    url: "/api/affiliate/jumia",
  },
  {
    id: "4",
    title: "PesaSharp Classic Tee",
    price: "Ksh 1,500",
    img: "/merch/4.png",
    url: "/api/affiliate/jumia",
  },
  {
    id: "5",
    title: "PesaSharp Classic Tee",
    price: "Ksh 1,500",
    img: "/merch/5.png",
    url: "/api/affiliate/jumia",
  },
  {
    id: "6",
    title: "PesaSharp Classic Tee",
    price: "Ksh 1,500",
    img: "/merch/6.png",
    url: "/api/affiliate/jumia",
  },
  {
    id: "7",
    title: "PesaSharp Classic Tee",
    price: "Ksh 1,500",
    img: "/merch/7.png",
    url: "/api/affiliate/jumia",
  },
  {
    id: "8",
    title: "PesaSharp Classic Tee",
    price: "Ksh 1,500",
    img: "/merch/8.png",
    url: "/api/affiliate/jumia",
  },
  {
    id: "9",
    title: "PesaSharp Classic Tee",
    price: "Ksh 1,500",
    img: "/merch/9.png",
    url: "/api/affiliate/jumia",
  },
];

export default function MerchPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Merch Store</h1>
      <p className="text-gray-600">
        Support PesaSharp by grabbing some cool merch! All purchases help fund
        free financial education.
      </p>

      <div className="grid md:grid-cols-3 gap-6">
        {merch.map((item) => (
          <Card key={item.id} title={item.title}>
            <div className="space-y-2">
              <div className="relative w-full h-48">
                <Image
                  src={item.img}
                  alt={item.title}
                  fill
                  className="object-cover rounded"
                />
              </div>
              <p className="text-sm text-gray-700">{item.price}</p>
              <Link
                href={item.url}
                className="block bg-brand text-white text-center py-2 rounded shadow hover:opacity-90"
              >
                Buy Now
              </Link>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
