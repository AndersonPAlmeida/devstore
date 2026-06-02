import { z } from 'zod'

const envShema = z.object({
  NEXT_PUBLIC_API_BASE_URL: z.url(),
  APP_URL: z.url(),
})

const parseEnv = envShema.safeParse(process.env)

if (!parseEnv.success) {
  console.error('Invalid environment variables', z.treeifyError(parseEnv.error))

  throw new Error('Invalid environment variables')
}

export const env = parseEnv.data
