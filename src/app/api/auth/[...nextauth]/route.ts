import { env } from "@/config/env";
import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

console.log("🚀 [NextAuth] Handler initialized");

const handler = NextAuth({
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        console.log("🔐 [NextAuth] Authorize function called");
        console.log("📧 [NextAuth] Credentials received:", credentials);
        
        if (!credentials?.email || !credentials?.password) {
          console.log("❌ [NextAuth] Missing credentials");
          throw new Error("Faltan credenciales");
        }

        const url = env.externalApi.url;
        console.log("🌐 [NextAuth] Making request to:", `${url}/login`);
    

        try {
          const response = await fetch(`${url}/login`, {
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
          
          if (!response.ok) {
            return null;
          }
          
          console.log("✅ [NextAuth] Authentication successful");
          const user={
            id: responseData.user.id,
            dni: responseData.user.dni,
            firstName: responseData.user.firstname,
            lastName: responseData.user.lastname,
            email: responseData.user.email,
            image: responseData.user.image,
            username: responseData.user.username,
            phone: responseData.user.phone,
          }
          
          return user
        } catch (error) {
          console.error("💥 [NextAuth] Error during authentication:", error);
          return null;
        }
      },
    }),
  ],
  session: {
    strategy: "jwt",
  },
  pages: {
    signIn: "/login", // opcional: tu página de login personalizada
  },
  secret: process.env.NEXTAUTH_SECRET,
});

// Wrapper para logging de peticiones GET
const loggedGET = async (req: Request, context: { params: { nextauth: string[] } }) => {
  console.log("📥 [NextAuth] GET request:", {
    method: req.method,
    url: req.url
  });
  
  try {
    const result = await handler(req, context);
    console.log("📤 [NextAuth] GET response sent successfully");
    return result;
  } catch (error) {
    console.error("💥 [NextAuth] GET handler error:", error);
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
