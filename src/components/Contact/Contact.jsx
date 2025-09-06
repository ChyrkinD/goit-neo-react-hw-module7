import { useDispatch } from "react-redux";
import styles from "./Contact.module.css";
import { deleteContact } from "../../redux/contactsOps";

export default function Contact({ data }) {
  const dispatch = useDispatch();

  const handleDelete = () => {
    dispatch(deleteContact(data.id));
  };

  return (
    <div className={styles.contact}>
      <div>
        <div className={styles.label}>👤 {data.name}</div>
        <div className={styles.label}>📞 {data.number}</div>
      </div>
      <button className={styles.button} onClick={handleDelete}>
        Delete
      </button>
    </div>
  );
}
