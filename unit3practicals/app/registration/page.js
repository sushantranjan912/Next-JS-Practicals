"use client";
import {useActionState} from "react";
import {registerStudent} from "./action";

const initialState={
    success:false,
    message:""
};

export default function RegistrationPage(){
    const[state, formAction, isPending]=useActionState(registerStudent,initialState);

    return(
        <div>
         <h1>Student Registration Form</h1>   
         <form action={formAction}>
         <input
          type="text"
          name="name"
          placeholder="Enter your name"
        />
         <br /><br />

        <input
          type="email"
          name="email"
          placeholder="Enter your email"
        />

        <br /><br />

        <input
          type="text"
          name="phone"
          placeholder="Enter phone number"
        />

        <br /><br />
        <select name="department" defaultValue="">
          <option value="" disabled>
            Select Department
          </option>

          <option value="CSE">CSE</option>
          <option value="IT">IT</option>
          <option value="ECE">ECE</option>
          <option value="ME">ME</option>
        </select>

        <br /><br />
         <button type="submit" disabled={isPending}>
          {isPending ? "Registering..." : "Register"}
        </button>

         </form>
         {state.message && (
        <p style={{ color: state.success ? "green" : "red" }}>
          {state.message}
        </p>
      )}
        </div>

    )
}