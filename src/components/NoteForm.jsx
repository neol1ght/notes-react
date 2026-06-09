import style from '../styles/Form.module.css'
const NoteForm = ({noteText, setNoteText, tag, setTag, addNote, setVisible }) => {

    const handleSubmit = (e) => {
        e.preventDefault()
        addNote({ text: noteText, tag, createdAt: new Date().toISOString() })
        setNoteText('')
        setTag('личное')
        setVisible(false)
    }
    return (


        <>
            <h1 className={style.formHeader}>Добавить заметку</h1>
            <form action="" onSubmit={handleSubmit} className={style.form}>
                <label htmlFor="noteName">Название заметки</label>
                <input type="text" id='noteName'
                       value={noteText}
                       onChange={(e) => setNoteText(e.target.value)} />
                <label htmlFor="noteTag">Тэг</label>
                <select
                    id='noteTag'
                    value={tag}
                    onChange={(e) => setTag(e.target.value)}>
                    <option value="личное">личное</option>
                    <option value="работа">работа</option>
                    <option value="дом">дом</option>
                </select>
                <button type='submit'>Добавить</button>
            </form>
        </>
    );
};

export default NoteForm;