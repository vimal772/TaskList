import Button from './Button.jsx';

export default function UserSidebar({ onProjectSelect, Projects, onSelect, selectedID }) {
    return <aside className="w-1/3 px-8 py-16 bg-stone-900 text-stone-50 md:w-72 rounded-r-xl">
        <h2 className="mb-8 font-bold md:text-xl uppercase text-stone-200">Your Projects</h2>
        <div>
            <Button onClick={onProjectSelect}>
                + Add Projects
            </Button>
        </div>
        <ul className="mt-8">
            {Projects.map((item) => {
                let cssClasses = 'w-full my-1 rounded-sm text-left px-2 py-1 hover:text-stone-200 hover:bg-stone-900'

                if(selectedID === item.Id) {
                    cssClasses += " bg-stone-800 text-stone-200"
                }else{
                    cssClasses += " text-stone-400"
                }

                return <li key={item.Id}>
                    <button className={cssClasses} onClick={()=>onSelect(item.Id)}>
                        {item.title}
                    </button>
                </li>
            })}
        </ul>
    </aside>
}