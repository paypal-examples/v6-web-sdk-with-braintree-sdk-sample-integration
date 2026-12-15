import React from "react";
import { useBraintreePayPalOneTimePaymentSession } from "@paypal/react-paypal-js";
import type { UseBraintreePayPalOneTimePaymentSessionProps } from "@paypal/react-paypal-js";

export const PayPalOneTimePaymentButton: React.FC<
  UseBraintreePayPalOneTimePaymentSessionProps
> = (props) => {
  const { isPending, handleClick } =
    useBraintreePayPalOneTimePaymentSession(props);

  return (
    <paypal-button
      type="pay"
      onClick={() => handleClick()}
      disabled={isPending}
    ></paypal-button>
  );
};
