import jwt from "jsonwebtoken";

const SECRET = process.env.JWT_SECRET!;

export const createToken = (id: number) => {
  return jwt.sign({ id }, SECRET, { expiresIn: "1h" });
};

export const verifyToken = (token?: string) => {
  if (!token) return null;
  try {
    const payload = jwt.verify(token, SECRET) as jwt.JwtPayload & { id?: number };
    return payload.id ?? null;
  } catch {
    return null;
  }
};