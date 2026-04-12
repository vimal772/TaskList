import UserSidebar from './components/UserSidebar.jsx';
import NewProject from "./components/NewProject.jsx";

function App() {
  return (
    <main className="flex gap-8 h-screen my-8">
      <UserSidebar />
      <NewProject />
    </main>
  );
}

export default App;
