import { useRef } from "react";

import Input from './Input.jsx';
import Dialog from './Dialog.jsx';

export default function NewProject({ onAdd, onCancel }) {
    const title = useRef()
    const description = useRef()
    const dueDate = useRef()
    const dialogRef = useRef()


    function handleClick() {
        const titleValue = title.current.value
        const descriptionValue = description.current.value
        const dueDateValue = dueDate.current.value
        if (
            titleValue.trim() === '' ||
            descriptionValue.trim() === '' ||
            dueDateValue.trim() === ''
        ) {
            //Open a dialog
            dialogRef.current.open()
            return;
        }

        onAdd({
            title: titleValue,
            description: descriptionValue,
            dueDate: dueDateValue
        })
    }

    return <>
        <Dialog ref={dialogRef} buttonCaption="CANCEL">
            <h2 className="text-xl font-bold text-stone-500 my-4">Invalid Inputs</h2>
            <p className="text-stone-400 mb-4">You forgot provide a valid value for every input, Please follow</p>
        </Dialog>
        <div className="w-[35rem] mt-16">
            <menu className="flex items-center justify-end gap-4 my-4">
                <li><button onClick={onCancel} className="text-stone-800 hover:text-stone-950">CANCEL</button></li>
                <li><button
                    onClick={handleClick}
                    className="px-6 py-2 rounded-md bg-stone-800 text-stone-50 hover:bg-stone-950">
                    SAVE</button></li>
            </menu>
            <div>
                <Input type="text" ref={title} title="Title" />
                <Input ref={description} title="Description" isTextArea />
                <Input type="date" ref={dueDate} title="Due Date" />
            </div>
        </div>
    </>
}