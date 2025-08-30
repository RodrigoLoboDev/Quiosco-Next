"use client";

import { useRouter } from "next/navigation";

const GoBackButton = () => {
  const router = useRouter();

  return (
    <button
      onClick={() => router.back()}
      className=" bg-amber-400 w-full lg:w-auto text-xl px-6 py-1 text-center font-bold cursor-pointer rounded-lg"
      type="button"
    >
      Volver
    </button>
  );
};

export default GoBackButton;
