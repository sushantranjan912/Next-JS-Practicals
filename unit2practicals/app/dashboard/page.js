export const dynamic="force-dynamic";
export default async function DashboardPage(){
    const response=await fetch(
       "https://jsonplaceholder.typicode.com/users",
       {
        cache:"no-store"
       }  
    );

    if(!response.ok){
        throw new Error("failded to fecth students");
    }

    const students=await response.json();
    return(
        <div>
            <h1>students dashboard</h1>
            <p>
                data fetched from server on every request
            </p>
            <h3>total students:{students.length}</h3>
            <h2>studnets list</h2>
            {
                students.map((student)=>(
                    <div className="card" key={student.id}>
                     <h3>{student.name}</h3>
          <p>Email: {student.email}</p>
          <p>Company: {student.company.name}</p>
          <p>City: {student.address.city}</p>
          </div>
                    
                ))
            }
        </div>

    );
}
