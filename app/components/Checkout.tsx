"use client";
import React, { useState } from "react";
import EthAddress from "./EthAddress";
import Success from "./Success";

const Checkout = () => {
  const [successfull, setSuccessfull] = useState(false);
  return (
    <div className="flex items-center p-4 overflow-y-auto  h-screen fixed inset-0 bg-black/20 w-screen justify-center">
      <div className="bg-white border border-light-green z-50 w-160   rounded-[30px] py-10 px-8 lg:px-16">
        {!successfull && (
          <EthAddress
            onSuccess={() => {
              setSuccessfull(true);
            }}
          />
        )}

        {successfull && (
          <Success
            back={() => {
              setSuccessfull(false);
            }}
          />
        )}
      </div>
    </div>
  );
};

export default Checkout;
