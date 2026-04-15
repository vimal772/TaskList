import { useRef, useImperativeHandle } from "react";

export default function Dialog({ref, onClose}) {
    const dialog = useRef()

    useImperativeHandle(ref, () => {
        return{
            open() {
                dialog.current.showModal()
            }
        }
    })
    return <dialog open ref={dialog} onCancel={onClose}>
        <p><strong>Error:</strong> Input cannot be empty!</p>
        <button onClick={onClose}>X Close</button>
    </dialog>
}