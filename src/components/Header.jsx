import Button from "./Button.jsx";
import logoImage from "../assets/no-projects.png";
export default function Header({onStartAddingProject}) {
  return (
    <header className="flex flex-col w-2/3 h-screen items-center justify-center gap-4">
      <img src={logoImage} alt="logo" className="w-24 " />
      <h2 className="uppercase font-bold text-stone-500 text-3xl ">
        No Project Selected
      </h2>
      <p className="text-stone-500 font-semibold text-xl">
        Please, select a project from your projects or click the button below to
        create one
      </p>
      <Button onClick={onStartAddingProject}>+ Create a new project</Button>
    </header>
  );
}
