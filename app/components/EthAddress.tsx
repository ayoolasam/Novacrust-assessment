import Image from "next/image";
import React from "react";
import Arrowleft from "@/app/assets/icons/ArrowLeft.svg";
import Copy from "@/app/assets/icons/copy.svg";
import Info from "@/app/assets/icons/info.svg";

interface EthAddressProps {
  onSuccess: () => void;
}

const EthAddress: React.FC<EthAddressProps> = ({ onSuccess }) => {
  const infoText =
    " Only send {USDT} to this address. Ensure the sender is on the {CELO} network otherwise you might lose your deposit";
  const handleSuccess = () => {
    onSuccess();
  };
  return (
    <div>
      <div className="flex gap-8 sm:gap-23.75 items-center">
        <Image src={Arrowleft} alt="Arrow-left" className="cursor-pointer" />
        <p className="font-medium text-[20px] text-primary ">
          Send ETH to the address below
        </p>
      </div>
      <div className="mt-8 flex flex-col items-center">
        <div className="rounded-[30px] bg-teal w-full max-w-62.5 border border-light-green py-2 px-4 flex items-center gap-2">
          <span className="font-medium text-[16px] text-primary">
            4LiV4YjbxsL6739MKghUd
          </span>
          <Image src={Copy} alt="copy" className="cursor-pointer" />
        </div>
        <div className="bg-grey px-6 py-4 rounded-[10px] w-full mt-16 flex flex-col gap-6">
          <div className="flex justify-between items-center w-full">
            <p className="text-grey-2 text-[14px]">Amount to send</p>
            <div className="flex gap-2">
              <p className="text-[16px] text-primary">100 ETH</p>
              <Image src={Copy} alt="copy" className="cursor-pointer" />
            </div>
          </div>
          <div className="flex justify-between items-center w-full">
            <p className="text-grey-2 text-[14px]">Network</p>

            <p className="text-[16px] text-primary"> ETH</p>
          </div>
          <div className="flex justify-between items-center w-full">
            <p className="text-grey-2 text-[14px]">Wallet</p>

            <p className="text-[16px] text-primary">Other</p>
          </div>
        </div>
        <div className="mt-6 flex w-full items-start  gap-2">
          <Image src={Info} alt="copy" className="cursor-pointer" />
          <p className="text-grey-2 w-full  text-[14px]">{infoText}</p>
        </div>
        <button
          onClick={handleSuccess}
          className="btn w-full instrument-sans font-bold  text-[16px] mt-32.75"
        >
          I have sent it
        </button>
      </div>
    </div>
  );
};

export default EthAddress;
