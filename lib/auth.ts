import NextAuth from 'next-auth'
import MicrosoftEntraID from 'next-auth/providers/microsoft-entra-id'
import { createServerClient } from './supabase-server'

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [
    MicrosoftEntraID({
      clientId: process.env.AZURE_AD_CLIENT_ID!,
      clientSecret: process.env.AZURE_AD_CLIENT_SECRET!,
      issuer: `https://login.microsoftonline.com/${process.env.AZURE_AD_TENANT_ID!}/v2.0/`,
    }),
  ],
  callbacks: {
    async signIn({ user }) {
      const domain = process.env.COLLEGE_EMAIL_DOMAIN ?? 'ch.students.amrita.edu'
      if (!user.email?.endsWith(`@${domain}`)) {
        return false
      }
      return true
    },
    async session({ session, token }) {
      if (session.user && token.sub) {
        session.user.id = token.sub
      }
      return session
    },
    async jwt({ token, account }) {
      if (account) {
        token.accessToken = account.access_token
      }
      return token
    },
  },
  events: {
    async signIn({ user, isNewUser }) {
      if (!isNewUser || !user.email || !user.id) return
      const supabase = createServerClient()
      await supabase.from('users').upsert(
        {
          id: user.id,
          email: user.email,
          microsoft_id: user.id,
          display_name: user.name ?? user.email.split('@')[0],
          onboarding_complete: false,
          created_at: new Date().toISOString(),
        },
        { onConflict: 'id' }
      )
    },
  },
  pages: {
    signIn: '/',
    newUser: '/onboarding',
    error: '/',
  },
})
