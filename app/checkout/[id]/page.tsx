import prisma from "@/lib/prisma";
import { notFound } from "next/navigation";
import CheckoutForm from "@/components/CheckoutForm";

export const dynamic = "force-dynamic";

export default async function CheckoutPage({
  params,
}: {
  params: { id: string };
}) {
  let product: any = null;

  try {
    product = await prisma.product.findUnique({
      where: { id: params.id },
    });
  } catch (error) {
    console.error("Failed to load checkout product:", error);
  }

  if (!product) {
    return (
      <div className="p-6 text-center text-gray-600">
        This product is temporarily unavailable. Please try again shortly.
      </div>
    );
  }

  return <CheckoutForm product={product} />;
}
