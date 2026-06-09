import {NavLink, Route, Routes} from "react-router-dom";
import style from '../styles/Navigate.module.css'

import NotesPage from '../pages/NotesPage.jsx'
import NotesAboutPage from '../pages/NotesAboutPage.jsx'
import NoteDetailPage from '../pages/NoteDetailPage.jsx'

const Navigate = () => {

    return (
        <>
            <nav className={style.navbar}>
                <ul>
                    <li><NavLink to='/'>Мои заметки</NavLink></li>
                    <li><NavLink to='/about'>О нас</NavLink></li>
                </ul>
            </nav>

            <Routes>
                <Route path='/' element={<NotesPage />}></Route>
                <Route path='/about' element={<NotesAboutPage />}></Route>
                <Route path='/note/:id' element={<NoteDetailPage />}></Route>
            </Routes>
        </>
    );
};

export default Navigate;