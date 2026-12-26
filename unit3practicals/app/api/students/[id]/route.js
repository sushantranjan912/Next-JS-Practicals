import { students } from "@/app/lib/students";

export async function PUT(request,{params}){
    const {id}=await params;
    const body=await request.json();
    const index=students.findIndex(
        (s)=>s.id==Number(id)
    );

    if(index==-1){
        return Response.json(
          {message: "student not found"},
          {status:404}

        );
    }

    students[index]={
        id:Number(id),
        name:body.name,
        course:body.course,
        email:body.email
    };

    return Response.json({
        message: "student updated successfully",
        student:students[index]
    });

}


export async function PATCH(request, { params }) {
  const { id } = await params;
  const body = await request.json();

  const student = students.find(
    (s) => s.id === Number(id)
  );

  if (!student) {
    return Response.json(
      { message: "Student not found" },
      { status: 404 }
    );
  }

  if (body.name) student.name = body.name;
  if (body.course) student.course = body.course;
  if (body.email) student.email = body.email;

  return Response.json({
    message: "Student partially updated",
    student
  });
}


export async function DELETE(request,{params}){
    const { id }=await params;
    const index=students.findIndex(
        (s)=>s.id===Number(id)
    );

    if(index==-1){
        return Response.json(
            {message: "student not found"},
            {status: 404}
        );
    }

    students.splice(index,1);
    return Response.json({
        message: "student deleted successfully"
    });

}