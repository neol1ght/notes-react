import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import {useFetch} from "../hooks/useFetch.js";
import '../general.css'
import style from '../styles/NoteDetailPage.module.css'

const NoteDetailPage = () => {
    const {deleteNote} = useFetch();
    const { id } = useParams()
    const navigate = useNavigate()
    const [note, setNote] = useState(null)
    const [loading, setLoading] = useState(true)
    const [isEditing, setIsEditing] = useState(false)
    const [editedNote, setEditedNote] = useState('')
    const [isEdited, setIsEdited] = useState(false)

    const handlerSaveNote = (e) => {
        e.preventDefault()
        fetch(`http://localhost:3001/notes/${id}`, {
            method: 'PATCH',
            body: JSON.stringify({text: editedNote}),
            headers: {"Content-Type": "application/json"}
        })
            .then(res => res.json())
            .then(updatedNote => {
                setNote(updatedNote)
                setIsEditing(false)


                console.log("Status: OK")
        })
            .catch(err => console.error(err))

    }

    useEffect(() => {

        fetch(`http://localhost:3001/notes/${id}`)
            .then(res => res.json())
            .then(data => {
                setNote(data)
                setLoading(false)
            })
    }, [id])

    useEffect( () => {
        if (note) {
           setEditedNote(note.text)
        }
    }, [note])

    if (loading) return <p className='loading'>Загрузка...</p>
    if (!note) return <p className='error'>Заметка не найдена</p>

    return (
        <div className={style.noteDetail}>
            <button onClick={() => navigate('/')} className={style.backButton}>← Назад</button>
            <input
                className={style.noteHeader}
                type='text'
                value={editedNote}
                onChange={(e) => {
                    setEditedNote(e.target.value)
                    setIsEditing(true)
                }}>
            </input>
            {isEditing ? (<button type='submit' onClick={(e) => handlerSaveNote(e)}>Сохранить</button>) : null}
            <p className={style.tag}>Тег: {note.tag}</p>
            <p>Создана: {new Date(note.createdAt).toLocaleDateString()}</p>
            <button onClick={() => {
                deleteNote(id)
                navigate('/')
            }}
            className={style.deleteButton}>Удалить</button>
        </div>
    )
}

export default NoteDetailPage