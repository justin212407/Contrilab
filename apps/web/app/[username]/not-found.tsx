import Link from "next/link";
import { HoverBorderGradient } from "@repo/ui";

export default function NotFound() {
  return (
    <div className="container mx-auto py-16 px-4 text-center">
      <div className="max-w-md mx-auto">
        <h2 className="text-2xl font-bold mb-4">Profile Not Found</h2>
        <p className="text-muted-foreground mb-6">
          The profile you&apos;re looking for doesn&apos;t exist or has been removed.
        </p>
        <div className="flex justify-center">
          <Link href="/">
            <HoverBorderGradient className="!bg-black/40 hover:!bg-black/60 !px-6 !py-3 mx-auto">
              <span className="text-white font-medium align-center">Return Home</span>
            </HoverBorderGradient>
          </Link>
        </div>
      </div>
    </div>
  );
}
