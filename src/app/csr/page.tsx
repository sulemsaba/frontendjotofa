import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { CSR } from "@/components/csr";

export const metadata: Metadata = pageMetadata({
  title: "CSR & Community Impact",
  description:
    "How JOTOFA GROUP gives back: supporting students, community health programmes, environmental conservation and tree planting in communities across Tanzania.",
  path: "/csr",
});

export default function CSRPage() {
  return (
    <div className="flex-1 pt-14 sm:pt-16">
      <CSR />
    </div>
  );
}
