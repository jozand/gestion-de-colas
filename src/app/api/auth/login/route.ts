export const runtime = "nodejs"; // ⬅️ OBLIGATORIO PARA PRISMA

import { prisma } from "@/lib/prisma";
import { verifyPassword, signJWT } from "@/lib/auth";

export async function POST(req: Request) {
  try {
    const { email, password } = await req.json();

    if (!email || !password) {
      return Response.json(
        { ok: false, message: "Email y contraseña son requeridos" },
        { status: 400 }
      );
    }

    const user = await prisma.usuario.findUnique({
      where: { email },
    });

    if (!user) {
      return Response.json(
        { ok: false, message: "Credenciales inválidas" },
        { status: 401 }
      );
    }

    const passwordCorrecta = await verifyPassword(password, user.passwordHash);

    if (!passwordCorrecta) {
      return Response.json(
        { ok: false, message: "Credenciales inválidas" },
        { status: 401 }
      );
    }

    if (!user.activo) {
      return Response.json(
        { ok: false, message: "El usuario está desactivado" },
        { status: 403 }
      );
    }

    const token = signJWT({
      usuarioId: user.usuarioId,
      email: user.email,
      rol: user.rol,
    });

    return Response.json(
      {
        ok: true,
        token,
        usuario: {
          usuarioId: user.usuarioId,
          email: user.email,
          rol: user.rol,
          nombre: user.nombre,
        },
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("❌ Error en login:", error);
    return Response.json(
      { ok: false, message: "Error interno del servidor" },
      { status: 500 }
    );
  }
}
