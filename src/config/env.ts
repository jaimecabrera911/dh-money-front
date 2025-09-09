/**
 * Configuración de variables de entorno
 * Este archivo centraliza y tipifica todas las variables de entorno de la aplicación
 */

// Función para validar que una variable de entorno existe
function getEnvVar(name: string, defaultValue?: string): string {
  const value = process.env[name] || defaultValue;
  if (!value) {
    throw new Error(`Variable de entorno requerida no encontrada: ${name}`);
  }
  return value;
}

// Función para obtener variables de entorno opcionales
function getOptionalEnvVar(name: string, defaultValue: string = ''): string {
  return process.env[name] || defaultValue;
}

// Configuración de NextAuth
export const nextAuthConfig = {
  url: getEnvVar('NEXTAUTH_URL', 'http://localhost:3003'),
  secret: getEnvVar('NEXTAUTH_SECRET', 'secret'),
} as const;

// Configuración de API externa (simulación)
export const externalApiConfig = {
  url: getOptionalEnvVar('EXTERNAL_API_URL', 'https://digitalmoney.digitalhouse.com/api'),
  key: getOptionalEnvVar('EXTERNAL_API_KEY', 'demo-api-key'),
} as const;

// Configuración de base de datos (Prisma)
export const databaseConfig = {
  url: getOptionalEnvVar('DATABASE_URL', 'file:./dev.db'),
} as const;

// Configuración general de la aplicación
export const appConfig = {
  nodeEnv: getOptionalEnvVar('NODE_ENV', 'development'),
  port: parseInt(getOptionalEnvVar('PORT', '3000'), 10),
  isDevelopment: process.env.NODE_ENV === 'development',
  isProduction: process.env.NODE_ENV === 'production',
} as const;

// Exportar todas las configuraciones
export const env = {
  nextAuth: nextAuthConfig,
  externalApi: externalApiConfig,
  database: databaseConfig,
  app: appConfig,
} as const;

// Tipos para TypeScript
export type EnvConfig = typeof env;
export type NextAuthConfig = typeof nextAuthConfig;
export type ExternalApiConfig = typeof externalApiConfig;
export type DatabaseConfig = typeof databaseConfig;
export type AppConfig = typeof appConfig;

// Validar configuración al importar el módulo
if (typeof window === 'undefined') {
  // Solo validar en el servidor
  try {
    console.log('✅ Variables de entorno cargadas correctamente');
    console.log(`🌐 NextAuth URL: ${env.nextAuth.url}`);
    console.log(`🔑 NextAuth Secret: ${env.nextAuth.secret}`);
    console.log(`🔗 API Externa: ${env.externalApi.url}`);
    console.log(`🗄️ Base de datos: ${env.database.url}`);
    console.log(`⚙️ Entorno: ${env.app.nodeEnv}`);
  } catch (error) {
    console.error('❌ Error al cargar variables de entorno:', error);
    process.exit(1);
  }
}