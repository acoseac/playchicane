import Image from "next/image";

export default function Phone({ shot, alt, priority }: { shot: string; alt: string; priority?: boolean }) {
  return (
    <div className="phone">
      <Image src={`/screenshots/${shot}.webp`} alt={alt} width={724} height={1574} priority={priority} />
    </div>
  );
}
