import { useRef, useImperativeHandle } from "react";
import { createPortal } from 'react-dom';

import Button from './Button.jsx';

export default function Dialog({children, ref, buttonCaption}) {
    const dialog = useRef()

    useImperativeHandle(ref, () => {
        return{
            open() {
                dialog.current.showModal()
            }
        }
    })
    return createPortal(<dialog ref={dialog} className="shadow-md rounded-md p-4 backdrop:bg-stone-900/90">
        {children}
        <form method="dialog" className="mt-4 text-right">
            <Button>{buttonCaption}</Button>
        </form>
    </dialog>, document.querySelector('#modal-root'))
}