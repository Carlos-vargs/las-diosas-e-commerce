import React from "react";

export default function ScrollTopButton() {
  return (
    <>
      <button type="button" aria-label="Volver arriba" className="scroll-top scroll-to-target" data-target="html">
        <i className="fas fa-angle-up"></i>
      </button>
    </>
  );
}
