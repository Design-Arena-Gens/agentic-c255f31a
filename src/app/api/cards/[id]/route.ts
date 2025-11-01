import { NextRequest, NextResponse } from "next/server";
import { Prisma } from "@/generated/prisma/client";
import { prisma } from "@/lib/prisma";
import { cardCreateSchema } from "@/lib/validation";
import { getCurrentUser } from "@/lib/auth";
import { serializeCard } from "@/lib/serializers";

async function assertOwnership(userId: string, cardId: string) {
  const card = await prisma.card.findFirst({
    where: { id: cardId, userId },
    include: { images: true },
  });
  return card;
}

export async function GET(_request: NextRequest, context: { params: Promise<{ id: string }> }) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await context.params;
    const card = await assertOwnership(user.id, id);
    if (!card) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }

    return NextResponse.json({ card: serializeCard(card) });
  } catch (error) {
    console.error("Get card error", error);
    return NextResponse.json({ error: "Unexpected error" }, { status: 500 });
  }
}

export async function PUT(request: NextRequest, context: { params: Promise<{ id: string }> }) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await context.params;
    const existing = await assertOwnership(user.id, id);
    if (!existing) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }

    const body = await request.json();
    const parsed = cardCreateSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.flatten().fieldErrors },
        { status: 422 },
      );
    }

    const { images = [], tags = [], ...rest } = parsed.data;

    const updated = await prisma.$transaction(async (tx: Prisma.TransactionClient) => {
      await tx.cardImage.deleteMany({ where: { cardId: existing.id } });

      return tx.card.update({
        where: { id: existing.id },
        data: {
          ...rest,
          tags: tags.length ? JSON.stringify(tags) : null,
          images: {
            create: images.map((image) => {
              const dataPart = image.dataUrl.split(",")[1] ?? image.dataUrl;
              return {
                data: Buffer.from(dataPart, "base64"),
                mimeType: image.mimeType,
              };
            }),
          },
        },
        include: { images: true },
      });
    });

    return NextResponse.json({ card: serializeCard(updated) });
  } catch (error) {
    console.error("Update card error", error);
    return NextResponse.json({ error: "Unexpected error" }, { status: 500 });
  }
}

export async function DELETE(_request: NextRequest, context: { params: Promise<{ id: string }> }) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await context.params;
    const existing = await assertOwnership(user.id, id);
    if (!existing) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }

    await prisma.card.delete({ where: { id: existing.id } });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Delete card error", error);
    return NextResponse.json({ error: "Unexpected error" }, { status: 500 });
  }
}
