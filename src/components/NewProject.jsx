import { useRef } from "react";

import Input from './Input.jsx';

export default function NewProject({ onAdd }) {
    const title = useRef()
    const description = useRef()
    const dueDate = useRef()

    function handleClick() {
        const titleValue = title.current.value
        const descriptionValue = description.current.value
        const dueDateValue = dueDate.current.value

        onAdd({
            title: titleValue,
            description: descriptionValue,
            dueDate: dueDateValue
        })
    }

    return <div className="w-[35rem] mt-16">
        <menu className="flex items-center justify-end gap-4 my-4">
            <li><button className="text-stone-800 hover:text-stone-950">CANCEL</button></li>
            <li><button
                onClick={handleClick}
                className="px-6 py-2 rounded-md bg-stone-800 text-stone-50 hover:bg-stone-950">
                SAVE</button></li>
        </menu>
        <div>
            <Input ref={title} title="Title" />
            <Input ref={description} title="Description" isTextArea />
            <Input ref={dueDate} title="Due Date" />
        </div>
    </div>
}