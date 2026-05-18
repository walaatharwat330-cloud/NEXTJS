
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import UserCard from './UserCard'; 

export const metadata = {
  title: "users",
  description: "users",
};

async function getUsers() {
  const res = await fetch('https://api.vercel.app/blog', {
 
  });

  if (!res.ok) {
    throw new Error('Failed to fetch data');
  }

  return res.json();
}

export default async function UsersPage() {
  const users = await getUsers();

  return (
    <Container className="mt-5">

      <Row>
        {users.map((user) => (
          <Col key={user.id} sm={12} md={6} lg={4}>
            <UserCard user={user} />
          </Col>
        ))}
      </Row>
    </Container>
  );
}