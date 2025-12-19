import { NextResponse,NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import jwt from "jsonwebtoken";

const SECRET = process.env.JWT_SECRET || "secret_key_temporaire";

export async function GET(req: NextRequest) {
  try {
    // Lire le cookie 'token' depuis la requête
    const cookieHeader = req.headers.get("cookie") || "";
    const match = cookieHeader.match(/(^|;\s*)token=([^;]+)/);
    const token = match ? match[2] : null;

    if (!token) {
      return NextResponse.json({ authenticated: false }, { status: 401 });
    }

    // Vérifier et décoder le JWT
    const payload = jwt.verify(token, SECRET) as { id: string; email: string; role: string };

    // Récupérer l'utilisateur depuis la base (sans le mot de passe)
    const user = await prisma.utilisateur.findUnique({
      where: { id: payload.id },
      select: { id: true, email: true, role: true, createdAt: true },
    });

    if (!user) {
      return NextResponse.json({ authenticated: false }, { status: 404 });
    }

    return NextResponse.json({ authenticated: true, user });
  } catch (err) {
    console.error("Erreur /api/auth/me:", err);
    return NextResponse.json({ authenticated: false }, { status: 401 });
  }
}