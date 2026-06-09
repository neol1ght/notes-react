import {useState} from "react";
import {useFetch} from "../hooks/useFetch.js";
import ModalWindow from "../components/ModalWindow.jsx";
import NotesList from "../components/NotesList.jsx";
import DeleteAllButton from '../components/DeleteAllButton.jsx';
import '../general.css'
import Filters from "../components/Filters.jsx";
const NotesPage = () => {
    const { notes, isLoading, error, addNote, deleteAllNotes } = useFetch()

    const [visible, setVisible] = useState(false)
    const [noteText, setNoteText] = useState('')
    const [tag, setTag] = useState('личное')
    const [activeTag, setActiveTag] = useState('все')


    if (isLoading) return <p className='loading'>Загрузка...</p>
    if (error) return <p className='error'>Ошибка: {error.message}</p>
    const filteredNotes = activeTag === 'все'
        ? notes
        : notes.filter(note => note.tag === activeTag)

    return (
        <div className='container'>
            <h1 className='header'>Ваши заметки</h1>

            <Filters setActiveTag={setActiveTag} />
            <NotesList
                notes={filteredNotes}
            />

            <div className='buttons-block'>
                <ModalWindow
                    noteText={noteText}
                    tag={tag}
                    visible={visible}
                    setVisible={setVisible}
                    setNoteText={setNoteText}
                    setTag={setTag}
                    addNote={addNote}
                />
                <DeleteAllButton deleteAllNotes={deleteAllNotes} />
            </div>


        </div>
    );
};

export default NotesPage;