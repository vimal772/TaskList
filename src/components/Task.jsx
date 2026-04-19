import NewTask from './NewTask.jsx';

export default function Task({ onAdd, onDelete, Tasks, selectedID}) {
    const filteredTask = Tasks.filter((task) => task.projectID === selectedID)

    return <section>
        <h2 className="text-xl font-bold tetx-stone-700 mb-4 ">
            Task
        </h2>
        <NewTask onAdd={onAdd} />
        {Tasks.length === 0 && 
        (<p className="text-stone-800 ">This Project does not have any task yet.</p>)}
        {Tasks.length > 0 && <ul>
                {filteredTask.map((task) => <li key={task.ID}>
                    <span>{task.name}</span>
                    <button>Clear</button>
                </li>)}
            </ul>}
    </section>
}