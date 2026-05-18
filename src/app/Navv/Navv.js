import React from 'react'
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { signOut } from "@/auth";
import Link from 'next/link';
export default function Navv() {

async function SIGNOUT(){
    "use server"
  await signOut({redirectTo:"/"})
  }

  return (
   <>
    <Navbar bg="dark" data-bs-theme="dark">
        <Container>
  
          <Nav className="me-auto">
            <Link  style={{margin:"10px",textDecoration:"none",color:"white"}}  href="/about">About</Link>
            <Link  style={{margin:"10px",textDecoration:"none",color:"white"}}  href="/contact">Contact</Link>
            <Link style={{margin:"10px",textDecoration:"none",color:"white"}}  href="/login">Login</Link>
            <Link style={{margin:"10px",textDecoration:"none",color:"white"}}  href="/users">Users</Link>
            <Link style={{margin:"10px",textDecoration:"none",color:"white"}}  href="/todoui">todos</Link>

            <form action={SIGNOUT}>
            <button className="btn btn-danger">SignOut</button>
           </form>
           

          </Nav>
        </Container>
      </Navbar>
   </>
  )
}
