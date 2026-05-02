import Link from "next/link";

export default function TerminalPage() {
  return (
    <div className="min-h-screen bg-[#0a192f] text-[#64ffda] font-mono p-8 flex flex-col justify-center items-center">
      <div className="w-full max-w-3xl border border-[#64ffda]/30 rounded-lg bg-black/50 overflow-hidden shadow-2xl">
        <div className="flex items-center px-4 py-2 border-b border-[#64ffda]/30 bg-black/80">
          <div className="flex space-x-2">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
          </div>
          <div className="mx-auto text-xs text-muted-foreground font-sans">terminal ~ bash</div>
        </div>
        <div className="p-6 h-[400px]">
          <p className="mb-4">$ ssh guest@harshkumarchaurasia.xyz</p>
          <p className="mb-4 text-white">Welcome to HKC Terminal System (v1.0.0)</p>
          <p className="mb-4">Guest access granted.</p>
          <p className="mb-4 text-muted-foreground">Type &apos;help&apos; to see available commands or &apos;exit&apos; to return.</p>
          <div className="flex items-center mt-8">
            <span className="text-[#64ffda]">guest@hkc:~$</span>
            <span className="w-2 h-5 bg-[#64ffda] ml-2 animate-pulse inline-block"></span>
          </div>
        </div>
      </div>
      <Link href="/" className="mt-8 text-muted-foreground hover:text-[#64ffda] transition-colors">
        &lt; Return to GUI
      </Link>
    </div>
  );
}
