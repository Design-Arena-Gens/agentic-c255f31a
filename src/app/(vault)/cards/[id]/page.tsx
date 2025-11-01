import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/auth";
import { serializeCard } from "@/lib/serializers";
import { CardDetail } from "@/components/cards/card-detail";

interface CardPageProps {
  params: { id: string };
}

export default async function CardDetailPage({ params }: CardPageProps) {
  const user = await requireUser();

  const record = await prisma.card.findFirst({
    where: { id: params.id, userId: user.id },
    include: { images: true },
  });

  if (!record) {
    notFound();
  }

  const card = serializeCard(record);

  return <CardDetail card={card} />;
}
