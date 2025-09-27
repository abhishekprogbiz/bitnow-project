"use client";

import React from "react";

const Button = ({
  children,
  variant = "dark",
  className = "",
  path = "",
  ...props
}) => {

  const buttonClass = `btn btn--${variant} ${className}`;

  return (
    <button
      className={buttonClass}
      {...props}
      suppressHydrationWarning 
    >
      {children}
    </button>
  );
};

export default Button;
