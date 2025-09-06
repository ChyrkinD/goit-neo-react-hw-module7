import { Formik, Form, Field, ErrorMessage } from "formik";
import { useId } from "react";
import * as Yup from "yup";
import { useDispatch } from "react-redux";
import styles from "./ContactForm.module.css";
import { addContact } from "../../redux/contactsOps";

const ContactFormSchema = Yup.object().shape({
  name: Yup.string()
    .min(3, "Too Short!")
    .max(50, "Too long!")
    .required("Required!"),
  number: Yup.string()
    .min(3, "Too Short!")
    .max(50, "Too long!")
    .required("Required!"),
});

const initialValue = {
  name: "",
  number: "",
};

export default function ContactForm() {
  const dispatch = useDispatch();
  const nameId = useId();
  const numberId = useId();

  const handleSubmit = (values, actions) => {
    dispatch(addContact(values));
    actions.resetForm();
  };

  return (
    <div className={styles.form}>
      <Formik
        initialValues={initialValue}
        onSubmit={handleSubmit}
        validationSchema={ContactFormSchema}
      >
        <Form className={styles.wrapper}>
          <div className={styles.inputGroup}>
            <label htmlFor={nameId} className={styles.label}>
              Name
            </label>
            <Field
              className={styles.input}
              type="text"
              name="name"
              id={nameId}
            />
            <ErrorMessage
              name="name"
              component="span"
              className={styles.error}
            />
          </div>

          <div className={styles.inputGroup}>
            <label htmlFor={numberId} className={styles.label}>
              Number
            </label>
            <Field
              className={styles.input}
              type="text"
              name="number"
              id={numberId}
            />
            <ErrorMessage
              name="number"
              component="span"
              className={styles.error}
            />
          </div>

          <button className={styles.button} type="submit">
            Add contact
          </button>
        </Form>
      </Formik>
    </div>
  );
}
