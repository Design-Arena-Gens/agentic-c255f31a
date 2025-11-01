import { NextResponse } from "next/server";
import { Prisma } from "@/generated/prisma/client";
import { prisma } from "@/lib/prisma";
import { cardCreateSchema, cardQuerySchema } from "@/lib/validation";
import { getCurrentUser } from "@/lib/auth";
import { serializeCard } from "@/lib/serializers";

export async function GET(request: Request) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const parsed = cardQuerySchema.safeParse(Object.fromEntries(searchParams.entries()));

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.flatten().fieldErrors },
        { status: 422 },
      );
    }

    const { page, pageSize, sortBy, sortDir, search, company, tag, name, email, createdAfter, createdBefore } =
      parsed.data;

    const where: Prisma.CardWhereInput = { userId: user.id };

    if (search) {
      where.OR = [
        { fullName: { contains: search } },
        { companyName: { contains: search } },
        { email: { contains: search } },
        { notes: { contains: search } },
      ];
    }

    if (company) {
      where.companyName = { contains: company };
    }

    if (tag) {
      where.tags = { contains: tag };
    }

    if (name) {
      where.fullName = { contains: name };
    }

    if (email) {
      where.email = { contains: email };
    }

    if (createdAfter || createdBefore) {
      const dateFilter: Prisma.DateTimeFilter = {};
      if (createdAfter) {
        dateFilter.gte = new Date(createdAfter);
      }
      if (createdBefore) {
        dateFilter.lte = new Date(createdBefore);
      }
      where.createdAt = dateFilter;
    }

    type CardWithImages = Prisma.CardGetPayload<{ include: { images: true } }>;

    const [total, items] = (await prisma.$transaction([
      prisma.card.count({ where }),
      prisma.card.findMany({
        where,
        orderBy: { [sortBy]: sortDir },
        skip: (page - 1) * pageSize,
        take: pageSize,
        include: { images: true },
      }),
    ])) as [number, CardWithImages[]];

    const cards = items.map((card) => serializeCard(card));

    const companyRows = await prisma.card.findMany({
      where: {
        userId: user.id,
        companyName: { not: null },
      },
      select: { companyName: true },
    });

    const companyCount = companyRows.reduce<Record<string, number>>((acc, row) => {
      if (row.companyName) {
        acc[row.companyName] = (acc[row.companyName] ?? 0) + 1;
      }
      return acc;
    }, {});

    return NextResponse.json({
      cards,
      page,
      pageSize,
      total,
      totalPages: Math.ceil(total / pageSize),
      companies: Object.entries(companyCount).map(([name, count]) => ({ name, count })),
    });
  } catch (error) {
    console.error("List cards error", error);
    return NextResponse.json({ error: "Unexpected error" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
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

    const card = await prisma.card.create({
      data: {
        ...rest,
        tags: tags.length ? JSON.stringify(tags) : null,
        userId: user.id,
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

    return NextResponse.json({ card: serializeCard(card) }, { status: 201 });
  } catch (error) {
    console.error("Create card error", error);
    return NextResponse.json({ error: "Unexpected error" }, { status: 500 });
  }
}
