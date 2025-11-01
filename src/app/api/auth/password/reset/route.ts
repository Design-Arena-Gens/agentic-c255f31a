import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { hashPassword } from "@/lib/auth";
import { passwordResetSchema } from "@/lib/validation";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = passwordResetSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.flatten().fieldErrors },
        { status: 422 },
      );
    }

    const { token, password } = parsed.data;

    const reset = await prisma.passwordResetToken.findFirst({
      where: {
        token,
        used: false,
        expiresAt: {
          gt: new Date(),
        },
      },
    });

    if (!reset) {
      return NextResponse.json({ error: { token: ["Invalid or expired token"] } }, { status: 400 });
    }

    const passwordHash = await hashPassword(password);

    await prisma.$transaction([
      prisma.user.update({
        where: { id: reset.userId },
        data: { passwordHash },
      }),
      prisma.passwordResetToken.update({
        where: { id: reset.id },
        data: { used: true },
      }),
      prisma.session.deleteMany({ where: { userId: reset.userId } }),
    ]);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Password reset error", error);
    return NextResponse.json({ error: "Unexpected error" }, { status: 500 });
  }
}
