import style from '../styles/Filters.module.css'
const Filters = ({setActiveTag}) => {
    return (
        <div className={style.filters}>
            <button onClick={() => setActiveTag('все')} className={style.filterButton}>все</button>
            <button onClick={() => setActiveTag('личное')} className={style.filterButton}>личное</button>
            <button onClick={() => setActiveTag('работа')} className={style.filterButton}>работа</button>
            <button onClick={() => setActiveTag('дом')} className={style.filterButton}>дом</button>
        </div>
    );
};

export default Filters;