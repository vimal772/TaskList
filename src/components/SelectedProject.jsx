import Task from './Task.jsx';

export default function selectedProject({ project, onDelete, onAddTask, onDeleteTask, Tasks, }) {
    const formattedDate = new Date(project.dueDate).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })

    return <div className="w-[35rem] mt-16">
        <header className="pb-4 mb-4 border-b-2 border-stone-500">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold mb-2 text-stone-600">
                    {project.title}
                </h1>
                <button className="text-stone-600 hover:text-stone-900"
                    onClick={onDelete}
                >
                    DELETE
                </button>
            </div>
            <p className="mb-4 text-stone-400">{formattedDate}</p>
            <p className="text-stone-600 whitespace-pre-wrap ">{project.description}</p>
        </header>
        <div>
            <Task onAdd={onAddTask} onDelete={onDeleteTask} Tasks={Tasks} selectedID={project.Id} />
        </div>
    </div>
}