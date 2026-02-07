export default function Loading() {
  return (
    <div className="flex h-[calc(100vh-80px)] w-full items-center justify-center bg-[#fcfbf8]/50 backdrop-blur-sm">
      <div className="relative flex flex-col items-center gap-4">
        {/* Spinning Rings */}
        <div className="relative size-20">
          <div className="absolute inset-0 rounded-full border-4 border-[#e7e2cf] opacity-30"></div>
          <div className="absolute inset-0 rounded-full border-4 border-[#edbc1d] border-t-transparent animate-spin"></div>
          <div className="absolute inset-2 rounded-full border-4 border-[#edbc1d]/40 border-b-transparent animate-spin direction-reverse duration-1000"></div>
          
          {/* Center Logo/Icon */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="size-8 bg-[#edbc1d] rounded-full animate-pulse shadow-lg shadow-[#edbc1d]/30"></div>
          </div>
        </div>

        {/* Text */}
        <div className="text-center space-y-1 animate-pulse">
            <h3 className="font-serif text-[#1b180d] font-bold text-lg tracking-tight">LuxeAura</h3>
            <p className="text-[10px] uppercase tracking-[0.3em] text-[#9a884c]">Loading</p>
        </div>
      </div>
    </div>
  );
}
