
import { todos } from "@/app/todos/data"; 

export function GET(){
    return Response.json(todos)
}

export async function POST(req){
    const todo=await req.json()
            const newtodo={
                id:todos.length+1,
                title:todo.title
            }
            todos.push(newtodo)
            return new Response(JSON.stringify(todos))
            
        }
      
        






        
        // export async function GET() {
        //     return new Response(JSON.stringify(todos), {
            //         status: 200,
        //         headers: { "Content-Type": "application/json" }
        //     });
        // }
        // export async function POST(req) {
            //     const todo = await req.json();
            
            //     const newTodo = {
                
            //         id: todos.length > 0 ? todos[todos.length - 1].id + 1 : 1,
            //         title: todo.title
            //     };
            
            //     todos.push(newTodo);
            //     return new Response(JSON.stringify(todos), {
                //         status: 201,
                //         headers: { "Content-Type": "application/json" }
                //     });
                // }