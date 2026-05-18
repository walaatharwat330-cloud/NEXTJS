
import Container from 'react-bootstrap/Container';
import Card from 'react-bootstrap/Card';
import CardBody from 'react-bootstrap/CardBody';   
import CardTitle from 'react-bootstrap/CardTitle'; 
import CardText from 'react-bootstrap/CardText';   
import Link from 'next/link';
import Button from 'react-bootstrap/Button';
export const metadata = {
  title: "User Details",
  description: "tUserDetails",
};

async function getUserDetails(userid) {
  const res = await fetch('https://api.vercel.app/blog');
  const allPosts = await res.json();

  return allPosts.find((post) => Number(post.id) === Number(userid));
}

export default async function UserDetails({ params }) {
 
  const { userid } = await params; 
  const user = await getUserDetails(userid);

  if (!user) {
    return (
      <Container className="mt-5 text-center">
        <h2 className="text-danger">user not found</h2>
      </Container>
    );
  }

  return (
    <Container className="mt-5">
      <Card className="p-4 shadow">
  
        <CardBody>
          <CardTitle className="display-6 text-primary mb-3">
            {user.author}
          </CardTitle>
          <CardText className="fs-5" >
            {user.content}
          </CardText>
          <Link href="/users" >
            <Button variant="success" className="mt-4">
              Go Back
            </Button>
          </Link>
        </CardBody>
      </Card>
    </Container>
  );
}