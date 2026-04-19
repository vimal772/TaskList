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
        {Tasks.length > 0 && <ul className="p-4 mt-8 rounded-md bg-stone-100">
                {filteredTask.map((task) => <li className="flex justify-between my-4" key={task.ID}>
                    <span>{task.name}</span>
                    <button className="text-stone-900 hover:text-red-600 hover:font-semibold" onClick={()=> onDelete(task.ID)}>Clear</button>
                </li>)}
            </ul>}
    </section>
}