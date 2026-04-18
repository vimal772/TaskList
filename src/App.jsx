import { useState } from "react";

import UserSidebar from './components/UserSidebar.jsx';
import NewProject from "./components/NewProject.jsx";
import NoProjectsSelected from './components/NoProjectsSelected.jsx';

function App() {
  const [ projectState, setProjectState ] = useState({
    selectedProjectID: null,
    Projects: []
  })

  function handleAddProject() {
    setProjectState(prevState => {
      return {
        ...prevState,
        selectedProjectID: undefined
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
      Id: projectState.Projects.length +1
    }

      setProjectState(prevState => {
        return {
          ...prevState,
          selectedProjectID: null,
          Projects: [...prevState.Projects, newValue]
        }
      })    
  }

  let content
  if(projectState.selectedProjectID === null) {
    content = <NoProjectsSelected onProjectSelect = {handleAddProject} />
  }else if(projectState.selectedProjectID === undefined) {    
    content = <NewProject onAdd={handleProjectAddition} onCancel={handleCancelProject}/>
  }

  return (
    <main className="flex gap-8 h-screen my-8">
      <UserSidebar onProjectSelect = {handleAddProject} Projects={projectState.Projects}/>
      {content}
    </main>
  );
}

export default App;
