import React from "react";

/** The API's error sentence (or the network error), shown as-is above a form. */
function FormError({ message }) {
  if (!message) return null;
  return (
    <div className="alert alert-danger" role="alert">
      {message}
    </div>
  );
}

/** The message to show for a failed request: the API's own words when it sent some. */
export function errorMessage(err) {
  return err?.response?.data?.error?.message ?? err?.message ?? "Something went wrong.";
}

export default FormError;
