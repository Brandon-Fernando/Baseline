
// import "./DetailsModal.css";
// import { useId, useRef } from "react";

// export default function BottomSheet() {
//   const dialogRef = useRef(null);
//   const titleId = useId();

//   return (
//     <>

//       <dialog ref={dialogRef} className="app-modal" aria-labelledby={titleId}>
//         <h2 id={titleId}>Details</h2>
//         <p>Your modal content goes here.</p>

//         <form method="dialog">
//           <button type="submit">Close</button>
//         </form>
//       </dialog>
//     </>
//   );
// }

import { useId } from "react";
import "./DetailsModal.css";

export default function BottomSheet({
  dialogRef,
  title,
  children,
  className = "",
}) {
  const titleId = useId();
  const close = () => dialogRef.current?.close();

  return (
    <dialog
      ref={dialogRef}
      className={["app-modal", className].filter(Boolean).join(" ")}
      aria-labelledby={titleId}
      onClick={(event) => {
        if (event.target !== event.currentTarget) return;

        const { top, right, bottom, left } =
          event.currentTarget.getBoundingClientRect();

        const clickedOutside =
          event.clientX < left ||
          event.clientX > right ||
          event.clientY < top ||
          event.clientY > bottom;

        if (clickedOutside) close();
      }}
    >
      <h2 id={titleId}>{title}</h2>

      {typeof children === "function" ? children({ close }) : children}

      <button type="button" onClick={close}>
        Close
      </button>
    </dialog>
  );
}