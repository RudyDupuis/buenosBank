import jwt from 'jsonwebtoken'
import type { JwtPayload } from '../../app/types'

const TOKEN_EXPIRY = '7d'

export function generateToken(userId: number, role: string): string {
  const config = useRuntimeConfig()
  return jwt.sign({ userId, role }, config.jwtSecret as string, {
    expiresIn: TOKEN_EXPIRY,
  })
}

export function verifyToken(token: string): JwtPayload {
  const config = useRuntimeConfig()
  return jwt.verify(token, config.jwtSecret as string) as JwtPayload
}
