import type {NextConfig} from "next";

const nextConfig: NextConfig = {
  rewrites: async () => [
    {
      source: "/api/:path*",
      destination: "https://mixo-fe-backend-task.vercel.app/:path*",
    },
  ],
  /* config options here */
};

export default nextConfig;
