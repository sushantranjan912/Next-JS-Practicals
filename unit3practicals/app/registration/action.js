"use server";

let students = [];

export async function registerStudent(prevState, formData) {

  const name = formData.get("name")?.trim();
  const email = formData.get("email")?.trim();
  const phone = formData.get("phone")?.trim();
  const department = formData.get("department");

  if (!name || !email || !phone || !department) {
    return {
      success: false,
      message: "All fields are required"
    };
  }

  if (name.length < 3) {
    return {
      success: false,
      message: "Name must have at least 3 characters"
    };
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return {
      success: false,
      message: "Enter a valid email"
    };
  }

  if (!/^\d{10}$/.test(phone)) {
    return {
      success: false,
      message: "Phone number must be 10 digits"
    };
  }

  const newStudent = {
    id: Date.now(),
    name,
    email,
    phone,
    department
  };

  students.push(newStudent);

  return {
    success: true,
    message: "Student registered successfully!"
  };
}