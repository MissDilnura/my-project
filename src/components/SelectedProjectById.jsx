function SelectedProjectById({ onCancel, onDelete, selectedProject }) {
  const btnClasses =
    "cursor-pointer px-12 py-4 font-semibold text-stone-200 rounded-md text-xl bg-stone-600 hover:bg-stone-900 hover:text-stone-100 hover:font-bold";
  const textClesses = "font-bold uppercase mt-8 text-stone-700 text-3xl mb-8";
  return (
    <div className="w-1/3 h-screen py-16 px-4">
      <menu className="flex items-center justify-end gap-4">
        <li>
          <button className={btnClasses} onClick={onCancel}>
            Back home
          </button>
        </li>
        <li>
          <button className={btnClasses} onClick={() => onDelete(selectedProject.id)}>Delete</button>
        </li>
      </menu>
      <h1 className={textClesses}>{selectedProject.title}</h1>
      <hr />
      <p className={textClesses}>{selectedProject.description}</p>
      <p className={textClesses}>{selectedProject.dueDate}</p>
    </div>
  );
}

export default SelectedProjectById;
