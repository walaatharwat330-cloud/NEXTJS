
import { todos } from "../data"; 

export async function DELETE(req, { params }) {

    const { id } = await params; 

    const index = todos.findIndex(todo => todo.id === parseInt(id));

    if (index !== -1) {
        todos.splice(index, 1);//splice(start, deleteCount)
    }

    return new Response(JSON.stringify(todos));
}