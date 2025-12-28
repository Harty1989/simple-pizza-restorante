import React from "react";

function Footer({ open }) {
  return (
    <div className="my-6">
      <p className="text-center">
        {open
          ? "We are happy to welcome you between 12:00 and 22:00."
          : "Closed"}
      </p>
    </div>
  );
}

export default Footer;
