import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <main className="min-h-[80vh] flex flex-col items-center justify-center px-6 text-center bg-[#FBFBFA]">
      <div className="max-w-md space-y-6">
        <div className="w-16 h-16 rounded-full border border-[#E5E1D7] bg-[#F5F2EB] flex items-center justify-center mx-auto">
          <Compass className="w-7 h-7 text-[#857B6E]" />
        </div>

        <div className="space-y-2">
          <span className="font-mono text-xs text-[#8E8B83] uppercase tracking-widest block">
            404 // SPATIAL VOID
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl text-[#141413]">
            Space Not Found
          </h1>
          <p className="text-sm text-[#686660] font-sans leading-relaxed">
            The requested drawing, plate, or case study does not exist or has been relocated.
          </p>
        </div>

        <div className="pt-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#141413] text-[#FBFBFA] font-mono text-xs uppercase tracking-widest hover:bg-[#3A3935] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Portfolio</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
