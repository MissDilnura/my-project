import { forwardRef, useImperativeHandle, useRef } from "react";
import Button from "./Button.jsx";

const Modal = forwardRef(function Modal({ btnCaption }, ref) {
  const dialog = useRef();
  useImperativeHandle(ref, () => {
    return {
      open() {
        dialog.current.showModal();
      },
    };
  });
  return (
    <dialog
      ref={dialog}
      className="backdrop:bg-stone-500 px-4 py-4 mx-auto my-72 bg-stone-400 rounded-md"
    >
      <h1 className="text-3xl font-semibold font-serif text-center my-6 text-stone-700">
        Opps... Something went wrong!
      </h1>
      <p className="text-center text-xl text-stone-500">
        Please, ensure that each input field should be filled with data
      </p>
      <form method="dialog">
        <Button>{btnCaption}</Button>
      </form>
    </dialog>
  );
});

export default Modal;
