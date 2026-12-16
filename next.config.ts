import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

// Served at the root of the custom domain upbioprodutos.com.br (public/CNAME).
// To preview on https://<user>.github.io/site-upb/ before the domain is wired,
// build with NEXT_PUBLIC_BASE_PATH=/site-upb.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  basePath: basePath || undefined,
};

export default withNextIntl(nextConfig);
