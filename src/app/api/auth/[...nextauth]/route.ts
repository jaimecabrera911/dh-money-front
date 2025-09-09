import { env } from "@/config/env";
import NextAuth, { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        
        if (!credentials?.email || !credentials?.password) {
          throw new Error("Faltan credenciales");
        }

        const url = env.externalApi.url;
    

        try {
          const response = await fetch(`${url}/auth/login`, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              email: credentials.email,
              password: credentials.password,
            }),
          });

          
          const responseData = await response.json();

          console.log("TOKEN",responseData.token);
          
          if (!response.ok) {
            return null;
          }
          
          const user={
            id: responseData.user.id,
            dni: responseData.user.dni,
            firstName: responseData.user.firstName,
            lastName: responseData.user.lastName,
            email: responseData.user.email,
            image: responseData.user.image,
            username: responseData.user.username,
            phone: responseData.user.phone,
            accessToken: responseData.token,
          }
          
          console.log("USER",user);
          return user
        } catch (error) {
          console.error("💥 [NextAuth] Error during authentication:", error);
          return null;
        }
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      // Persist the OAuth access_token to the token right after signin
      if (user) {
        token.accessToken = user.accessToken;
        token.id = user.id;
        token.firstName = user.firstName;
        token.lastName = user.lastName;
        token.username = user.username;
        token.dni = user.dni;
        token.phone = user.phone;
      }
      return token;
    },
    async session({ session, token }) {
      // Send properties to the client
      session.user.accessToken = token.accessToken;
      session.user.id = token.id as string;
      session.user.firstName = token.firstName;
      session.user.lastName = token.lastName;
      session.user.username = token.username;
      return session;
    },
  },
  session: {
    strategy: "jwt",
  },
  pages: {
    signIn: "/login", // opcional: tu página de login personalizada
  },
  secret: process.env.NEXTAUTH_SECRET,
};

const handler = NextAuth(authOptions);

// Wrapper para logging de peticiones GET
const loggedGET = async (req: Request, context: { params: { nextauth: string[] } }) => {
  try {
    const result = await handler(req, context);
    return result;
  } catch (error) {
    throw error;
  }
};

// Wrapper para logging de peticiones POST
const loggedPOST = async (req: Request, context: { params: { nextauth: string[] } }) => {
  console.log("📥 [NextAuth] POST request:", {
    method: req.method,
    url: req.url
  });
  
  try {
    const result = await handler(req, context);
    console.log("📤 [NextAuth] POST response sent successfully");
    return result;
  } catch (error) {
    console.error("💥 [NextAuth] POST handler error:", error);
    throw error;
  }
};

export { loggedGET as GET, loggedPOST as POST };
