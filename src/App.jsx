import { useState } from "react";

import UserSidebar from './components/UserSidebar.jsx';
import NewProject from "./components/NewProject.jsx";
import NoProjectsSelected from './components/NoProjectsSelected.jsx';
import SelectedProject from './components/SelectedProject.jsx';

function App() {
  const [projectState, setProjectState] = useState({
    selectedProjectID: null,
    Projects: [],
    Tasks: []
  })
  function handleSelectedProject(id) {
    setProjectState(prevState => {
      return {
        ...prevState,
        selectedProjectID: id
      }
    })
  }

  function handleAddTask(text) {
    setProjectState(prevState => {
      const newTask = {
        name: text,
        ID: prevState.selectedProjectID +'-'+ prevState.Tasks.length,
        projectID: prevState.selectedProjectID
      }
      return {
        ...prevState,
        Tasks: [...prevState.Tasks, newTask]
      }
    })
  }

  function hadleDeleteTask(inputID) {
    setProjectState(prevState => {
      return {
        ...prevState,
        Tasks: prevState.Tasks.filter(
          (Task) => Task.ID !== inputID
        )
      }
    })
  }


  function handleAddProject() {
    setProjectState(prevState => {
      return {
        ...prevState,
        selectedProjectID: undefined
      }
    })
  }

  function handleDeleteProject() {
    setProjectState(prevState => {
      return {
        ...prevState,
        selectedProjectID: null,
        Projects: prevState.Projects.filter(
          (project) => project.Id !== prevState.selectedProjectID
        )
      }
    })
  }

  function handleCancelProject() {
    setProjectState(prevState => {
      return {
        ...prevState,
        selectedProjectID: null
      }
    })
  }

  function handleProjectAddition(projectValue) {
    const newValue = {
      ...projectValue,
      Id: projectState.Projects.length + 1
    }

    setProjectState(prevState => {
      return {
        ...prevState,
        selectedProjectID: null,
        Projects: [...prevState.Projects, newValue]
      }
    })
  }
  let selectedProject = projectState.Projects.find((project) => project.Id === projectState.selectedProjectID)
  let content = <SelectedProject
    project={selectedProject}
    onDelete={handleDeleteProject}
    Tasks={projectState.Tasks}
    onDeleteTask={hadleDeleteTask}
    onAddTask={handleAddTask}
  />
  if (projectState.selectedProjectID === null) {
    content = <NoProjectsSelected onProjectSelect={handleAddProject} />
  } else if (projectState.selectedProjectID === undefined) {
    content = <NewProject onAdd={handleProjectAddition} onCancel={handleCancelProject} />
  }

  return (
    <main className="flex gap-8 h-screen my-8">
      <UserSidebar onProjectSelect={handleAddProject} selectedID={projectState.selectedProjectID} onSelect={handleSelectedProject} Projects={projectState.Projects} />
      {content}
    </main>
  );
}

export default App;
