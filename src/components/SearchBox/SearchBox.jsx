import { useId } from "react";
import { useDispatch } from "react-redux";
import { changeFilter } from "../../redux/filtersSlice";
import styles from "./SearchBox.module.css";

export default function SearchBox() {
  const searchId = useId();
  const dispatch = useDispatch();

  const handleChange = (e) => {
    dispatch(changeFilter(e.target.value));
  };

  return (
    <div className={styles.wrapper}>
      <label htmlFor={searchId}>Find contacts by name</label>
      <input
        className="input"
        id={searchId}
        type="text"
        onChange={handleChange}
      />
    </div>
  );
}
