import Link from 'next/link';
import { Button } from 'antd';

const HomePage = () => {
  return (
    <div>
      <h1>Welcome to the Homepage</h1>
      <Link href="/dashboard">
        <Button type="primary">Go to Dashboard</Button>
      </Link>
    </div>
  );
};

export default HomePage;
