import type { Prisma } from "@/generated/prisma/client";

type CardWithImages = Prisma.CardGetPayload<{ include: { images: true } }>;
type CardImage = CardWithImages["images"][number];

export function imageToDataUrl(image: CardImage) {
  const base64 = Buffer.from(image.data).toString("base64");
  return `data:${image.mimeType};base64,${base64}`;
}

export function serializeCard(card: CardWithImages) {
  return {
    ...card,
    createdAt: card.createdAt.toISOString(),
    updatedAt: card.updatedAt.toISOString(),
    tags: card.tags ? (JSON.parse(card.tags) as string[]) : [],
    images: card.images.map(imageToDataUrl),
  };
}
