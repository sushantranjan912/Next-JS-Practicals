export const revalidate=10;
const API_URL="https://jsonplaceholder.typicode.com/posts?_limit=6";
export default async function AnnouncementsPage(){
    const response=await fetch(API_URL,{
        next: {
            revalidate:10
        }

    });

    if(!response.ok){
        throw new Error("failed to fecth announcements");
    }

    const announcements=await response.json();
    return(
        <div>
            <h1>latest announcements</h1>
            {announcements.map((item)=>(
                <div key={item.id}>
                <h2>{item.title}</h2>
                <p>{item.body}</p>
                <hr />
                </div>
                
            ))}

        </div>
    )
}