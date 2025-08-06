import { Layout, Menu, Card, Typography, Button, Space, message, Avatar } from 'antd';
import { UserOutlined, IdcardOutlined } from '@ant-design/icons';
import Link from 'next/link';
import { useEffect } from 'react';

const { Header, Content } = Layout;
const { Title, Text } = Typography;

export default function Dashboard() {
  const [messageApi, contextHolder] = message.useMessage();

  useEffect(() => {
    messageApi.open({
      type: 'success',
      content: 'Page Loaded!',
    });
  }, []);

  return (
    <Layout>
      {contextHolder}
      <Header>
        <Menu theme="dark" mode="horizontal">
          <Menu.Item key="1">
            <Link href="/">Home</Link>
          </Menu.Item>
          <Link href='/dashboard'><Menu.Item key="2">Dashboard</Menu.Item></Link>
        </Menu>
      </Header>
      <Content style={{ padding: '20px' }}>
        <Card title="Student Information" style={{ width: 300 }}>
          <Avatar style={{ backgroundColor: 'gray', height: 100, width: 100, fontSize: 20 }}>S</Avatar>
          <Title level={4}>
            <UserOutlined /> Full Name: Slyvia
          </Title>
          <Text>
            <IdcardOutlined /> Student ID: 123456
          </Text>
          <br />
          <Text>Current Semester: Summer 2025</Text>
          <br />
          <Text>GPA: 3.8</Text>
          <br />
          <Text>Active Status: Active</Text>
          <br />
          <Space style={{ marginTop: '20px' }}>
            <Button type="primary">View Profile</Button>
            <Button type="default">Log Out</Button>
          </Space>
        </Card>
      </Content>
    </Layout>
  );
}
