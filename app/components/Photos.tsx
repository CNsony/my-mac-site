import Image from "next/image";

export default function Photos() {
  return (
    <div className="space-y-3">
      <h2 className="text-lg font-semibold">相册</h2>
      <div className="grid grid-cols-3 gap-2">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="aspect-square overflow-hidden rounded-md ring-1 ring-black/10 dark:ring-white/10">
            <Image src="/vercel.svg" alt="demo" width={200} height={200} className="w-full h-full object-cover" />
          </div>
        ))}
      </div>
    </div>
  );
}


