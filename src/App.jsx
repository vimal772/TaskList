import UserSidebar from './components/UserSidebar.jsx';
import NewProject from "./components/NewProject.jsx";
import NoProjectsSelected from './components/NoProjectsSelected.jsx';

function App() {
  return (
    <main className="flex gap-8 h-screen my-8">
      <UserSidebar />
      <NoProjectsSelected />
    </main>
  );
}

export default App;
