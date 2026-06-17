import { NextAuthOptions } from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import GoogleProvider from 'next-auth/providers/google';

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: 'credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        // Dummy user - GANTI DENGAN DATABASE REAL DI PRODUCTION
        if (
          credentials?.email === 'student@demo.com' &&
          credentials?.password === 'password123'
        ) {
          return {
            id: '1',
            name: 'Student User',
            email: 'student@demo.com',
            role: 'STUDENT',
            tenantId: 'demo',
          };
        }
        if (
          credentials?.email === 'instructor@demo.com' &&
          credentials?.password === 'password123'
        ) {
          return {
            id: '2',
            name: 'Instructor User',
            email: 'instructor@demo.com',
            role: 'INSTRUCTOR',
            tenantId: 'demo',
          };
        }
        if (
          credentials?.email === 'admin@demo.com' &&
          credentials?.password === 'password123'
        ) {
          return {
            id: '3',
            name: 'Admin User',
            email: 'admin@demo.com',
            role: 'ADMIN',
            tenantId: 'demo',
          };
        }
        return null;
      },
    }),
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID ?? '',
      clientSecret: process.env.GOOGLE_CLIENT_SECRET ?? '',
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.role = (user as unknown as { role: string }).role;
        token.tenantId = (user as unknown as { tenantId: string }).tenantId;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        (session.user as unknown as { role: string }).role = token.role as string;
        (session.user as unknown as { tenantId: string }).tenantId = token.tenantId as string;
      }
      return session;
    },
  },
  pages: {
    signIn: '/auth/login',
  },
  session: {
    strategy: 'jwt',
  },
  secret: process.env.NEXTAUTH_SECRET,
};
