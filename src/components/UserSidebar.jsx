import Button from './Button.jsx';

export default function UserSidebar({ onProjectSelect, Projects }) {
    return <aside className="w-1/3 px-8 py-16 bg-stone-900 text-stone-50 md:w-72 rounded-r-xl">
        <h2 className="mb-8 font-bold md:text-xl uppercase text-stone-200">Your Projects</h2>
        <div>
            <Button onClick={onProjectSelect}>
                + Add Projects
            </Button>
        </div>
        <ul className="mt-8">
            {Projects.map((item) => {
                return <li key={item.Id}>
                    <button className="w-full my-1 text-stone-400 rounded-sm text-left px-2 py-1 hover:text-stone-200 hover:bg-stone-900">
                        {item.title}
                    </button>
                </li>
            })}
        </ul>
    </aside>
}