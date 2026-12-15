import React from "react";
import { useBraintreePayPalCheckoutWithVaultSession } from "@paypal/react-paypal-js";
import type { UseBraintreePayPalCheckoutWithVaultSessionProps } from "@paypal/react-paypal-js";

export const BraintreePayPalCheckoutWithVaultButton: React.FC<
  UseBraintreePayPalCheckoutWithVaultSessionProps
> = (props) => {
  const { isPending, handleClick } =
    useBraintreePayPalCheckoutWithVaultSession(props);

  return (
    <paypal-button
      type="pay"
      onClick={() => handleClick()}
      disabled={isPending}
    ></paypal-button>
  );
};
