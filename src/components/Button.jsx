export default function Button({ children, ...proxyProps }) {
  return (
    <p className="text-center my-4">
      <button
        {...proxyProps}
        className="border-none text-stone-200 px-12 py-4 bg-stone-700 text-xl rounded-md hover:bg-stone-900 cursor-pointer hover:text-stone-50 font-semibold"
      >
        {children}
      </button>
    </p>
  );
}
