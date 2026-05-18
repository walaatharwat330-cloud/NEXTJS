import { signIn } from "@/auth";

//import { signIn } from "next-auth/react";
import React from 'react'
export const metadata = {
  title: "Login",
  description: "login",
};

export default function Login() {

 async function LOGIN(){
  "use server";
  await signIn("google",{
    redirectTo:"/users",});

 }
  return <>
  
<form action={LOGIN}>
<button className="btn btn-primary">signIn With Google</button>
</form>
  </>
    
}

// import React from "react";

// export const metadata = {
//   title: "Login",
// };

// export default function Login() {
//   return (
//     <>
//       <form>
//         <button className="btn btn-primary">
//           Login
//         </button>
//       </form>
//     </>
//   );
// }