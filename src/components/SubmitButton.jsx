import React from "react";

/** A submit button that shows a spinner and its busy label while its own
 *  request runs (CU-1k5vxj9f91p), and is disabled until then.
 *
 *  <SubmitButton busy={saving} busyLabel="Creating your account…">Create account</SubmitButton>
 */
function SubmitButton({ busy = false, busyLabel, disabled = false, className = "btn btn-primary", children }) {
  return (
    <button type="submit" className={className} disabled={busy || disabled} aria-busy={busy}>
      {busy ? (
        <>
          <span className="spinner-border spinner-border-sm me-2" aria-hidden="true" />
          <span role="status">{busyLabel ?? children}</span>
        </>
      ) : (
        children
      )}
    </button>
  );
}

export default SubmitButton;
