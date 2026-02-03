import { useRef } from "react";

import UserInput from "./UserInput.jsx";
import Modal from "./Modal.jsx";

export default function AddNewProject({ onCancel, onAdd }) {
  const btnClasses =
    "cursor-pointer px-12 py-4 font-semibold text-stone-200 rounded-md text-xl bg-stone-600 hover:bg-stone-900 hover:text-stone-100 hover:font-bold";
  const modal = useRef();
  const title = useRef();
  const description = useRef();
  const dueDate = useRef();
  function handleSave() {
    const enteredTitle = title.current.value;
    const enteredDescription = description.current.value;
    const enteredDueDate = dueDate.current.value;

    if (
      enteredTitle.trim() === "" ||
      enteredDescription.trim() === "" ||
      enteredDueDate.trim() === ""
    ) {
      modal.current.open();
      return;
    }

    onAdd({
      title: enteredTitle,
      description: enteredDescription,
      dueDate: enteredDueDate,
    });
  }
  return (
    <>
      <Modal btnCaption="Okay" ref={modal} />
      <div className="w-1/3 h-screen py-16 px-4">
        <menu className="flex items-center justify-end gap-4">
          <li>
            <button className={btnClasses} onClick={onCancel}>
              Cancel
            </button>
          </li>
          <li>
            <button className={btnClasses} onClick={handleSave}>
              Save
            </button>
          </li>
        </menu>
        <div>
          <UserInput ref={title} type="text" label="title" />
          <UserInput ref={description} label="description" textarea={true} />
          <UserInput ref={dueDate} type="date" label="date" />
        </div>
      </div>
    </>
  );
}
