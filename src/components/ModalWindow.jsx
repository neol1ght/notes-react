import NoteForm from "./NoteForm.jsx";
import style from "../styles/ModalWindow.module.css";
const ModalWindow = ({noteText, tag, visible, setVisible, setNoteText, setTag, addNote}) => {

    const iconClasses = ['material-icons', style.icon];

    const modalClasses = [style.modal]
    if (visible) {
        modalClasses.push(style.active)
    }

    return (
        <>
            <div
                onClick={() => setVisible(true)}
                className={style.modalButton}>
                <i className={iconClasses.join(' ')}>add</i>
            </div>
            <div
                className={modalClasses.join(' ')}
                onClick={() => setVisible(false)}>

                <div
                    className={style.modalContent}
                    onClick={(e) => e.stopPropagation()}>

                   <NoteForm
                       noteText={noteText}
                       setNoteText={setNoteText}
                       tag={tag}
                       setTag={setTag}
                       addNote={addNote}
                       setVisible={setVisible}
                   />
                </div>
            </div>
        </>

    );
};

export default ModalWindow;