export default function selectedProjectID({ project }) {
    return <div className="w-[35rem] mt-16">
        <header className="pb-4 mb-4 border-b-2 border-stone-500">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold mb-2 text-stone-600">
                    {project.title}
                </h1>
                <button className="text-stone-600 hover:text-stone-900">
                    DELETE
                </button>
            </div>
            <p className="mb-4 text-stone-400">Due Date</p>
            <p className="text-stone-600 whitespace-pre-wrap ">{project.description}</p>
        </header>
        <div>
            Task
        </div>
    </div>
}