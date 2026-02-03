import Button from "./Button.jsx";

function Sidebar({ onStartAddingProject, projects, handleSelectedProject }) {
  return (
    <aside className="h-screen w-1/3 px-8 py-8 bg-stone-800 rounded-r-xl rounded-b-xl">
      <h2 className="font-bold text-center uppercase text-stone-100 text-3xl mb-8">
        Your Projects
      </h2>
      <Button onClick={onStartAddingProject}>+ New Project</Button>
      <ol className="my-8 flex flex-col items-start justify-center">
        {projects.map((project) => (
          <li
            key={project.id}
            className="font-semibold text-stone-300 py-4 px-8 cursor-pointer hover:bg-stone-700 w-full rounded-md hover:text-stone-100 hover:font-bold text-xl"
          >
            <button onClick={() => handleSelectedProject(project.id)} className="block w-full cursor-pointer">{project.title}</button>
          </li>
        ))}
      </ol>
    </aside>
  );
}

export default Sidebar;
