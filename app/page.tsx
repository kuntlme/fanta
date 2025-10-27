import Container from "@/components/container";
import Hero from "@/components/hero";
import Navbar from "@/components/navbar";
import Image from "next/image";

export default function Home() {
  return (
    <div className="background flex flex-col items-center h-screen relative">
      <div className="max-w-5xl mx-auto absolute inset-0 h-full w-full">
        <div className="left-line inset-y-0 left-0 h-full w-px absolute bg-linear-to-b from-neutral-300/50 via-nutral-200 to-transparend" />
        <div className="right-line inset--0 right-0 h-full w-px absolute bg-linear-to-b from-neutral-300/50 via-nutral-200 to-transparend" />
      </div>
      <Container className="">
        <Navbar />
        <Hero />
      </Container>
      <div className="mx-auto relative">
        <div className="horizontal-line inset-x-0 h-px w-full absolute bg-linear-to-r from-neutral-300/50 via-nutral-200 to-transparend" />
        <div className="max-w-5xl mx-auto p-4 w-full">
          <Image
            src={"/hero-ui-v5.webp"}
            alt="photo"
            height={1000}
            width={1000}
            className="rounded-xl w-full object-cover shadow-md
            mask-b-from-40% to-100%"
          />
        </div>
      </div>
    </div>
  );
}
