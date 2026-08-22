import { ImageResponse } from "next/og";
import { AppIconMark } from "@/lib/app-icon";

export async function GET() {
  return new ImageResponse(<AppIconMark size={512} radius={116} />, { width: 512, height: 512 });
}
