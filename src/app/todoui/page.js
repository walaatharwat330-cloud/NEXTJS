
"use client"
import React, { useState } from "react";

export default function TodoUi() {
   const [todos, setTodos] = useState([])
   const [addTodo, setAddTodo] = useState("")

   async function getData(){
      const res = await fetch("/todos")
      const data = await res.json()
      setTodos(data)
   }

   async function adddTodo(){
      
      if (!addTodo.trim()) return;

      await fetch("/todos", {
          method: "POST",
          body: JSON.stringify({ title: addTodo }),
      })
      setAddTodo("")
      getData() 
   }

   async function handleDeleteTodo(id) {
      await fetch(`/todos/${id}`, {
          method: "DELETE"
      })
      getData() 
   }

   const styles = {
      container: { padding: "40px", maxWidth: "550px", margin: "40px auto", fontFamily: "Arial, sans-serif", backgroundColor: "#f9f9f9", borderRadius: "12px", boxShadow: "0 4px 12px rgba(0,0,0,0.08)" },
      title: { textAlign: "center", color: "#333", marginBottom: "25px" },
      inputGroup: { display: "flex", gap: "10px", marginBottom: "20px" },
      input: { flex: 1, padding: "12px", fontSize: "16px", border: "1px solid #ccc", borderRadius: "6px", outline: "none" },
      addButton: { padding: "12px 24px", fontSize: "16px", backgroundColor: "#28a745", color: "white", border: "none", borderRadius: "6px", cursor: "pointer", fontWeight: "bold" },
      showButton: { display: "block", width: "100%", padding: "12px", fontSize: "16px", backgroundColor: "#007bff", color: "white", border: "none", borderRadius: "6px", cursor: "pointer", fontWeight: "bold", marginBottom: "20px" },
      list: { listStyle: "none", padding: 0 },
      listItem: { display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 15px", backgroundColor: "white", marginBottom: "8px", borderRadius: "6px", borderBottom: "1px solid #eee", boxShadow: "0 2px 4px rgba(0,0,0,0.02)" },
      deleteButton: { padding: "6px 12px", backgroundColor: "#dc3545", color: "white", border: "none", borderRadius: "4px", cursor: "pointer", fontWeight: "bold" }
   };

   return (
      <div style={styles.container}>
      

         <div style={styles.inputGroup}>
            <input 
               type="text" 
               name="todoo" 
               value={addTodo} 
               onChange={(e) => { setAddTodo(e.target.value) }}
               style={styles.input}
               placeholder="Enter todo title..."
            />
            <button onClick={adddTodo} style={styles.addButton}>Add Todo</button>
         </div>

         <button onClick={getData} style={styles.showButton}>
            Show Data
         </button>

         <ul style={styles.list}>
            {todos.map((todo) => {
               return (
                  <li key={todo.id} style={styles.listItem}>
                     <span style={{ color: "#444", fontSize: "16px" }}>{todo.title}</span>
                     <button 
                        onClick={() => handleDeleteTodo(todo.id)} 
                        style={styles.deleteButton}
                     >
                        Delete
                     </button>
                  </li>
               )
            })}
         </ul>
      </div>
   )
}