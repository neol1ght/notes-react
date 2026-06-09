import {useState, useEffect, useCallback} from 'react'

const URL = 'http://localhost:3001'

export const useFetch = () => {
    const [notes,setNotes] = useState([])
    const [isLoading, setIsLoading] = useState(true)
    const [error, setError] = useState('')

    const fetchNotes = useCallback( () => {
        return fetch(`${URL}/notes`)
            .then(res => res.json())
            .then(data => {
                setNotes(data)
                setIsLoading(false)
            })
            .catch(err =>{
                setError(err)
                setIsLoading(false)
            })
    }, [])

    const fetchNote = useCallback((id) => {
        return fetch(`${URL}/notes/${id}`)
        .then(res => res.json())

    }, [])

    const addNote = useCallback((note) => {

        fetch(`${URL}/notes`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(note)
        })
            .then(res => res.json())
            .then(newNote => {
                setNotes(prev => [...prev, newNote])
                return newNote
            })
    }, [])
    const deleteAllNotes = useCallback(() => {
        const confirm = window.confirm('Вы действительно хотите все удалить?')
        if (confirm) {
            return Promise.all(
                notes.map(({ id }) =>
                    fetch(`${URL}/notes/${id}`, { method: 'DELETE' })
                        .catch(() => {})
                )).then(() => setNotes([]))
        } else {
            return 0;
        }


    }, [notes])

    const deleteNote = useCallback((id) => {
        setNotes(prev => prev.filter((note) => note.id !== id))
        return fetch(`${URL}/notes/${id}`, {
            method: 'DELETE',

        })
    }, [notes])

    useEffect(() => {
        fetchNotes()
    }, [fetchNotes])

    return {
        notes,
        isLoading,
        error,
        fetchNotes,
        fetchNote,
        addNote,
        deleteNote,
        deleteAllNotes,
    }
}