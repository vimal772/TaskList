import { useState } from "react";

export default function NewTask({onAdd}) {
    const [ enteredText, setEnteredText ] = useState('')

    function handleClick() {
        if(enteredText.trim() === '') return;

        onAdd(enteredText)
        setEnteredText('')
    }

    function handleChange(event) {
        setEnteredText(event.target.value)
    }

    return <div className="flex items-center gap-4">
        <input type="text" className="w-64 px-2 py-1 bg-stone-200 rounded-sm" value={enteredText} onChange={handleChange} />
        <button className="text-stone-700 hover:text-stone-900" onClick={handleClick}>Add Task </button>
    </div>
}