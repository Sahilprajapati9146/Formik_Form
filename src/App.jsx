import React from "react";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import FormikInput from "./component/FormikInput";

const SignupSchema = Yup.object().shape({
  username: Yup.string()
    .min(3, "Too Short!")
    .max(15, "Too Long!")
    .required("Username is required"),
  email: Yup.string().email("Invalid email").required("Email is required"),
  password: Yup.string()
    .min(6, "Min 6 characters")
    .required("Password is required"),
  age: Yup.number()
    .positive("Must be positive")
    .integer("Must be an integer")
    .required("Age is required"),
});

const App = () => {
  return (
    <div className="max-w-md mx-auto mt-10 p-6 border rounded-lg shadow">
      <h2 className="text-2xl font-bold mb-4">Signup Form</h2>
      <Formik
        initialValues={{ username: "", email: "", password: "", age: "" }}
        validationSchema={SignupSchema}
        onSubmit={(values, { resetForm }) => {
          console.log(values);
          alert("Form Submitted!");
          resetForm();
        }}
      >
        {({ isSubmitting }) => (
          <Form>
            <FormikInput name="username" type="text" label="Username" />
            <FormikInput name="email" type="email" label="Email" />
            <FormikInput name="password" type="password" label="Password" />
            <FormikInput name="age" type="number" label="Age" />

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-blue-500 text-white p-2 rounded-md mt-3 hover:bg-blue-600"
            >
              Submit
            </button>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default App;
