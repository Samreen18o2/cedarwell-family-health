import Image from "next/image";

type LogoProps = {
  className?: string;
};

export function Logo({ className = "" }: LogoProps) {
  return (
    <div className={`flex items-center gap-2.5 ${className}`.trim()}>
      <Image
        src="/logo.png"
        alt=""
        width={34}
        height={43}
        priority
        className="h-[34px] w-auto shrink-0"
        aria-hidden
      />
      <div className="leading-none">
        <span className="font-sans text-[1.05rem] font-bold tracking-[0.04em] text-cedar-charcoal sm:text-[1.15rem]">
          CEDARWELL
        </span>
        <span className="mt-1 block text-[0.5rem] font-semibold uppercase tracking-[0.24em] text-cedar-muted sm:text-[0.5625rem]">
          Family Health
        </span>
      </div>
    </div>
  );
}
