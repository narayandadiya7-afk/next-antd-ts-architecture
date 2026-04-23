"use client";

import React from "react";
import { Typography, Card, Button, Avatar, Form, Input } from "antd";
import { UserOutlined } from "@ant-design/icons";

const { Title } = Typography;

export default function ProfilePage() {
  return (
    <div className='space-y-6 max-w-3xl'>
      <div className='flex items-center justify-between'>
        <div>
          <Title
            level={2}
            className='!mb-2'
          >
            Profile
          </Title>
          <p className='text-gray-600'>Manage your account and preferences.</p>
        </div>
        <Avatar
          size={64}
          icon={<UserOutlined />}
        />
      </div>

      <Card>
        <Form layout='vertical'>
          <Form.Item label='Full Name'>
            <Input placeholder='Admin Name' />
          </Form.Item>
          <Form.Item label='Email'>
            <Input placeholder='admin@example.com' />
          </Form.Item>
          <Form.Item>
            <Button type='primary'>Save Changes</Button>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
}
