import React from "react";
import { BreakpointContext } from "../_providers/BreakpointProvider/BreakpointProvider";

const useBreakpoint = () => {
  const context = React.useContext(BreakpointContext);

  if (!context) {
    throw new Error("No Context");
  }

  if (!context.installed) {
    throw new Error("Must be called inside Breakpoint.Provider");
  }

  return context;
};

export default useBreakpoint;
