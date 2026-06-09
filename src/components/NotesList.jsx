import {Link} from 'react-router-dom'
import style from '../styles/NotesList.module.css'

const NotesList = ({notes}) => {

    const TAG_COLORS = {
        'личное': { bg: '#ffffa9', border: '#c1c100', color: '#c1c100' },
        'работа': { bg: '#c9e4ff', border: '#4a90d9', color: '#4a90d9' },
        'дом':  { bg: '#d4f5d4', border: '#2ecc71', color: '#2ecc71' },
    }



    return (
        <div className={style.noteContainer}>
            {notes.map((note, index) => (
                <div key={note.id} className={style.note}>
                    <Link to={`/note/${note.id}`}>
                        <span className={style.noteText}>{index + 1}. {note.text}</span>

                        <span style={{
                            backgroundColor: TAG_COLORS[note.tag].bg,
                            borderColor: TAG_COLORS[note.tag].border,
                            color: TAG_COLORS[note.tag].color,
                        }} className={style.noteTag}>
                            {note.tag}
                        </span>
                    </Link>
                </div>
            ))}
        </div>
    );
};

export default NotesList;