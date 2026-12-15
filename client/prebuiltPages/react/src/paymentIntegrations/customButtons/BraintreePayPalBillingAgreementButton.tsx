import React from "react";
import { useBraintreePayPalBillingAgreementSession } from "@paypal/react-paypal-js";
import type { UseBraintreePayPalBillingAgreementSessionProps } from "@paypal/react-paypal-js";

export const PayPalBillingAgreementButton: React.FC<
  UseBraintreePayPalBillingAgreementSessionProps
> = (props) => {
  const { isPending, handleClick } =
    useBraintreePayPalBillingAgreementSession(props);

  return (
    <paypal-button
      type="checkout"
      onClick={() => handleClick()}
      disabled={isPending}
    ></paypal-button>
  );
};
