"use client";
import Link from 'next/link';
import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';

export default function UserCard({ user }) {
  return (
    <Card style={{ width: '100%', marginBottom: '20px' }} className="shadow-sm">
      <Card.Body>
        <Card.Title>{user.author}</Card.Title>
        <Card.Text className="text-muted text-truncate">
          {user.content}
        </Card.Text>
  
        <Link href={`/users/${user.id}`} >
          <Button variant="primary">view Details</Button>
        </Link>
      </Card.Body>
    </Card>
  );
}