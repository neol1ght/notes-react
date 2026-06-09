import style from '../styles/DeleteButton.module.css'
import trashIcon from '../assets/icon-trash.png'
const DeleteAllButton = ({deleteAllNotes}) => {
    const styles = [style.icon, 'material-icons']

    return (
        <button onClick={deleteAllNotes} className={style.button}>
            <i className={styles.join(' ')}>delete</i>
        </button>
    );
};

export default DeleteAllButton;