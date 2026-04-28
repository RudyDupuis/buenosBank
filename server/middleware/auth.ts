import { verifyToken } from '../utils/jwt'

/**
 * Attach the authenticated user payload to the event context.
 * Only runs for routes under /api/ that are not auth endpoints.
 */
export default defineEventHandler((event) => {
  const url = event.node.req.url ?? ''

  // Skip auth endpoints — they manage their own token handling
  if (url.startsWith('/api/auth/')) return

  const authHeader = getHeader(event, 'authorization')
  if (!authHeader?.startsWith('Bearer ')) return

  const token = authHeader.slice(7)
  try {
    event.context.auth = verifyToken(token)
  } catch {
    // Token present but invalid — leave context.auth undefined
  }
})
