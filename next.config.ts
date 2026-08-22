import type { NextConfig } from "next";
import createNextIntl from "next-intl/plugin";
import withFlowbiteReact from "flowbite-react/plugin/nextjs";

const nextConfig: NextConfig = {
  experimental: {
    viewTransition: true,
  },
  poweredByHeader: false,
  async redirects() {
    return [
      {
        source:
          "/es/services/:legacy(existing-projects|mejoras-web-sitios|melhorias-web-sites|new-projects|desarrollo-desde-cero|desenvolvimento-do-zero)",
        destination: "/es/services/desarrollo-web",
        permanent: true,
      },
      {
        source:
          "/pt/services/:legacy(existing-projects|mejoras-web-sitios|melhorias-web-sites|new-projects|desarrollo-desde-cero|desenvolvimento-do-zero)",
        destination: "/pt/services/desenvolvimento-web",
        permanent: true,
      },
      {
        source:
          "/en/services/:legacy(existing-projects|mejoras-web-sitios|melhorias-web-sites|new-projects|desarrollo-desde-cero|desenvolvimento-do-zero)",
        destination: "/en/services/web-development",
        permanent: true,
      },
      {
        source:
          "/services/:legacy(existing-projects|mejoras-web-sitios|melhorias-web-sites|new-projects|desarrollo-desde-cero|desenvolvimento-do-zero)",
        destination: "/services/desarrollo-web",
        permanent: true,
      },
      {
        source: "/es/services/presencia-impacto",
        destination: "/es/services/desarrollo-web",
        permanent: true,
      },
      {
        source: "/es/services/presencia-impacto/desde-cero",
        destination: "/es/services/desarrollo-web/web-personalizada",
        permanent: true,
      },
      {
        source: "/es/services/presencia-impacto/proyecto-existente",
        destination: "/es/services/desarrollo-web/performance-web",
        permanent: true,
      },
      {
        source: "/es/services/autogestion-contenido",
        destination: "/es/services/desarrollo-web/web-personalizada",
        permanent: true,
      },
      {
        source: "/es/services/autogestion-contenido/:scenario(desde-cero|proyecto-existente)",
        destination: "/es/services/desarrollo-web/web-personalizada",
        permanent: true,
      },
      {
        source: "/es/services/ecommerce",
        destination: "/es/services/desarrollo-web",
        permanent: true,
      },
      {
        source: "/es/services/ecommerce/:scenario(desde-cero|proyecto-existente)",
        destination: "/es/services/desarrollo-web/performance-web",
        permanent: true,
      },
      {
        source: "/es/services/automatizacion-interna/:scenario(desde-cero|proyecto-existente)",
        destination: "/es/services/automatizacion-interna/plataformas-operacion",
        permanent: true,
      },
      {
        source: "/en/services/presence-impact",
        destination: "/en/services/web-development",
        permanent: true,
      },
      {
        source: "/en/services/presence-impact/from-scratch",
        destination: "/en/services/web-development/custom-web",
        permanent: true,
      },
      {
        source: "/en/services/presence-impact/existing-project",
        destination: "/en/services/web-development/web-performance",
        permanent: true,
      },
      {
        source: "/en/services/content-management",
        destination: "/en/services/web-development/custom-web",
        permanent: true,
      },
      {
        source: "/en/services/content-management/:scenario(from-scratch|existing-project)",
        destination: "/en/services/web-development/custom-web",
        permanent: true,
      },
      {
        source: "/en/services/ecommerce",
        destination: "/en/services/web-development",
        permanent: true,
      },
      {
        source: "/en/services/ecommerce/:scenario(from-scratch|existing-project)",
        destination: "/en/services/web-development/web-performance",
        permanent: true,
      },
      {
        source: "/en/services/internal-automation/:scenario(from-scratch|existing-project)",
        destination: "/en/services/internal-automation/internal-platforms",
        permanent: true,
      },
      {
        source: "/pt/services/presenca-impacto",
        destination: "/pt/services/desenvolvimento-web",
        permanent: true,
      },
      {
        source: "/pt/services/presenca-impacto/do-zero",
        destination: "/pt/services/desenvolvimento-web/web-personalizada",
        permanent: true,
      },
      {
        source: "/pt/services/presenca-impacto/projeto-existente",
        destination: "/pt/services/desenvolvimento-web/performance-web",
        permanent: true,
      },
      {
        source: "/pt/services/autogestao-conteudo",
        destination: "/pt/services/desenvolvimento-web/web-personalizada",
        permanent: true,
      },
      {
        source: "/pt/services/autogestao-conteudo/:scenario(do-zero|projeto-existente)",
        destination: "/pt/services/desenvolvimento-web/web-personalizada",
        permanent: true,
      },
      {
        source: "/pt/services/ecommerce",
        destination: "/pt/services/desenvolvimento-web",
        permanent: true,
      },
      {
        source: "/pt/services/ecommerce/:scenario(do-zero|projeto-existente)",
        destination: "/pt/services/desenvolvimento-web/performance-web",
        permanent: true,
      },
      {
        source: "/pt/services/automacao-interna/:scenario(do-zero|projeto-existente)",
        destination: "/pt/services/automacao-interna/plataformas-operacao",
        permanent: true,
      },
      {
        source: "/services/presencia-impacto",
        destination: "/services/desarrollo-web",
        permanent: true,
      },
      {
        source: "/services/presencia-impacto/desde-cero",
        destination: "/services/desarrollo-web/web-personalizada",
        permanent: true,
      },
      {
        source: "/services/presencia-impacto/proyecto-existente",
        destination: "/services/desarrollo-web/performance-web",
        permanent: true,
      },
      {
        source: "/services/autogestion-contenido",
        destination: "/services/desarrollo-web/web-personalizada",
        permanent: true,
      },
      {
        source: "/services/autogestion-contenido/:scenario(desde-cero|proyecto-existente)",
        destination: "/services/desarrollo-web/web-personalizada",
        permanent: true,
      },
      {
        source: "/services/ecommerce",
        destination: "/services/desarrollo-web",
        permanent: true,
      },
      {
        source: "/services/ecommerce/:scenario(desde-cero|proyecto-existente)",
        destination: "/services/desarrollo-web/performance-web",
        permanent: true,
      },
      {
        source: "/services/automatizacion-interna/:scenario(desde-cero|proyecto-existente)",
        destination: "/services/automatizacion-interna/plataformas-operacion",
        permanent: true,
      },
    ];
  },
};

const withNextIntl = createNextIntl();
export default withFlowbiteReact(withNextIntl(nextConfig));
