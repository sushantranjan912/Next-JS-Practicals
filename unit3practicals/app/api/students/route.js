import { students } from "@/app/lib/students"

export async function GET() {
  return Response.json({
    message: "Students fetched successfully",
    students: students
  });
}

export async function POST(request){
    const body=await request.json();

    const newStudent={
        id:students.length+1,
        name:body.name,
        course:body.course,
        email:body.email
    };

    students.push(newStudent);
    return Response.json(newStudent, {status:201});
}
