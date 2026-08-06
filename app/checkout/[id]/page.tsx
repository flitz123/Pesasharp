import prisma from "@/lib/prisma";
import { notFound } from "next/navigation";
import CheckoutForm from "@/components/CheckoutForm";

export default async function CheckoutPage({
  params,
}: {
  params: { id: string };
}) {
  const product = await prisma.product.findUnique({
    where: { id: params.id },
  });

  if (!product) return notFound();

  return <CheckoutForm product={product} />;
}
