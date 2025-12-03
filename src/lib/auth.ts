import bcrypt from "bcryptjs";
import jwt, { JwtPayload } from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET ?? "dev-secret-change-this";
const JWT_EXPIRES = "8h";

// Payload estricto para tu sistema
export interface AuthTokenPayload extends JwtPayload {
  usuarioId: number;
  rol: string;
  email: string;
}

// ===============================
// PASSWORD
// ===============================

export function verifyPassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

// ===============================
// JWT
// ===============================

// Firmar token
export function signJWT(payload: AuthTokenPayload): string {
  return jwt.sign(payload, JWT_SECRET, {
    expiresIn: JWT_EXPIRES,
  });
}

// Verificar token
export function verifyJWT(token: string): AuthTokenPayload {
  return jwt.verify(token, JWT_SECRET) as AuthTokenPayload;
}
