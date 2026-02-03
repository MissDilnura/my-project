import { useState } from "react";

import AddNewProject from "./components/AddNewProject";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar.jsx";
import SelectedProjectById from "./components/SelectedProjectById.jsx";

function handleLog() {
  console.log("Bu mening Loyiham");
}
handleLog();

function App() {
  const [projectsData, setProjectsData] = useState({
    projects: [],
    selectedProjectId: undefined,
  });
  function handleStartAddingProject() {
    setProjectsData((previousData) => {
      return {
        ...previousData,
        selectedProjectId: null,
      };
    });
  }
  function handleCancelAddingProject() {
    setProjectsData((previousData) => {
      return {
        ...previousData,
        selectedProjectId: undefined,
      };
    });
  }
  function handleAddProject(inputsData) {
    setProjectsData((previousData) => {
      const projectId = Math.random();
      const newProject = {
        id: projectId,
        ...inputsData,
      };
      return {
        ...previousData,
        projects: [...previousData.projects, newProject],
        selectedProjectId: undefined,
      };
    });
  }
  function handleSelectedProject(projectId) {
    setProjectsData((previousData) => {
      return {
        ...previousData,
        selectedProjectId: projectId,
      };
    });
  }
  function handleDelete(projectId) {
    setProjectsData((previousData) => {
      return {
        ...previousData,
        projects: previousData.projects.filter(
          (project) => project.id !== projectId
        ),
        selectedProjectId: undefined,
      };
    });
  }

  const selectedProject = projectsData.projects.find(
    (project) => project.id === projectsData.selectedProjectId
  );
  let content;
  if (projectsData.selectedProjectId === null) {
    content = (
      <AddNewProject
        selectedProject={selectedProject}
        onCancel={handleCancelAddingProject}
        onAdd={handleAddProject}
      />
    );
  } else if (projectsData.selectedProjectId === undefined) {
    content = <Header onStartAddingProject={handleStartAddingProject} />;
  } else {
    content = (
      <SelectedProjectById
        onDelete={handleDelete}
        selectedProject={selectedProject}
        onCancel={handleCancelAddingProject}
      />
    );
  }

  return (
    <main className="h-screen flex justify-start items-center gap-16">
      <Sidebar
        handleSelectedProject={handleSelectedProject}
        onStartAddingProject={handleStartAddingProject}
        projects={projectsData.projects}
      />
      {content}
    </main>
  );
}

export default App;
