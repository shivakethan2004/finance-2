import axios from "axios";
import NextAuth from "next-auth";
import GoogleProvider from "next-auth/providers/google";

const handler = NextAuth({
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
  ],
  callbacks: {
    async jwt({ token, account, user }) {
      if (account?.id_token) {
        token.idToken = account.id_token;
      }
      return token;
    },

    async session({ session, token }: any) {
      session.idToken = token.idToken;

      try {
        const response = await axios.post(
          `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/user/google-register/`,
          {
            token: session.idToken,
            terms_accepted: true,
          }
        );

        session.access_token = response.data.access_token;
        session.refresh_token = response.data.refresh_token;
        session.email = response.data.email;
        session.isVerified = response.data.is_verified;
        session.role = response.data.role;
        session.is_onboarded = response.data.is_onboarded;
        session.registration_type = response.data.registration_type;
        
      } catch (error: any) {
        console.error("Google sign-in error:", error);
      }

      return session;
    },
  },
});

export { handler as GET, handler as POST };
