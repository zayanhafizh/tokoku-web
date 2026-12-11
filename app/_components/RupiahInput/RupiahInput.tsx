"use client";

import { NumberInput } from "@mantine/core";

export default NumberInput.withProps({
  thousandSeparator: ".",
  decimalSeparator: ",",
  prefix: "Rp ",
  allowNegative: false,
  allowDecimal: false,
  min: 0,
  hideControls: true,
});
