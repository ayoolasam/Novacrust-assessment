import Image from "next/image";
import React from "react";
import Novacrust from "@/app/assets/logos/Novacrust.png";
import SuccessIcon from "@/app/assets/icons/success.svg";
import Copy from "@/app/assets/icons/copy.svg";

interface successProps {
  back: () => void;
}

const Success: React.FC<successProps> = ({ back }) => {
  const handleBack = () => {
    back();
  };
  return (
    <div className="flex flex-col items-center">
      <Image src={Novacrust} alt="logo" height={24} />

      <Image src={SuccessIcon} alt="logo" className="mt-[73.5px]" />
      <div className="flex flex-col gap-2 mt-8 text-center">
        <p className="text-nova-black text-[24px] font-medium">
          Your transaction is processing.
        </p>
        <p className="text-[20px] text-grey-2">
          The recipient will receive it shortly.
        </p>
      </div>

      <div className="flex justify-between mt-10 bg-grey py-4 px-6 rounded-[10px] items-center w-full">
        <p className="text-grey-2 text-[14px]">Transaction ID</p>
        <div className="flex gap-2">
          <p className="text-[16px] text-primary">NC123456789</p>
          <Image src={Copy} alt="copy" className="cursor-pointer" />
        </div>
      </div>
      <p
        onClick={handleBack}
        className="instrument-sans mb-28.75 font-bold text-[16px] text-primary mt-15 cursor-pointer"
      >
        Go back to home
      </p>
    </div>
  );
};

export default Success;
