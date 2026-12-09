// Adiciona a política de segurança de conteúdo (CSP) e a proteção contra
// clickjacking às páginas do site. Só roda em produção: nas pré-visualizações
// o Netlify precisa exibir o site dentro de um iframe e injetar a barra de
// revisão, e essas regras bloqueariam isso.

const CSP = [
  "default-src 'none'",
  "script-src 'self'",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src https://fonts.gstatic.com",
  "img-src 'self' data:",
  "connect-src 'self'",
  "manifest-src 'self'",
  "base-uri 'none'",
  "form-action 'none'",
  "frame-ancestors 'none'",
  "object-src 'none'",
  "upgrade-insecure-requests",
].join("; ");

export default async (request, context) => {
  const response = await context.next();

  if (context.deploy?.context !== "production") return response;

  const type = response.headers.get("content-type") || "";
  if (!type.includes("text/html")) return response;

  response.headers.set("Content-Security-Policy", CSP);
  response.headers.set("X-Frame-Options", "DENY");
  return response;
};

export const config = {
  path: "/*",
  excludedPath: [
    "/*.js",
    "/*.css",
    "/*.png",
    "/*.jpg",
    "/*.jpeg",
    "/*.svg",
    "/*.ico",
    "/*.webp",
    "/*.xml",
    "/*.txt",
  ],
  onError: "bypass",
};
