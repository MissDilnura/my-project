import { forwardRef } from "react";

const UserInput = forwardRef(function UserInput({ textarea, label, ...proxyProps }, ref) {
  const inputClasses =
    "bg-stone-500 w-full block mb-4 rounded-md px-6 overflow-hidden py-4 whitespace-pre-line border-none outline-none text-stone-100 text-md font-semibold";
  return (
    <p className="flex flex-col items-start gap-4">
      <label className="uppercase text-xl font-semibold text-stone-700">
        {label}
      </label>
      {textarea && <textarea ref={ref} {...proxyProps} className={inputClasses + " h-44"} />}
      {!textarea && <input ref={ref} {...proxyProps} className={inputClasses} />}
    </p>
  );
})

export default UserInput;