"use client";

import React from "react";
import { Typography, Card, Button, Breadcrumb } from "antd";
import { HomeOutlined } from "@ant-design/icons";

const { Title } = Typography;

export default function MediaBlogsPage() {
  return (
    <div className='space-y-6'>
      <Breadcrumb
        items={[
          { href: "/admin/dashboard", title: <HomeOutlined /> },
          { href: "/admin/media", title: "Media & Content" },
          { title: "Blogs" },
        ]}
      />

      <div className='flex items-center justify-between'>
        <div>
          <Title
            level={2}
            className='!mb-2'
          >
            Blogs
          </Title>
          <p className='text-gray-600'>Manage blog posts and authors.</p>
        </div>
        <Button type='primary'>Create Post</Button>
      </div>

      <Card>
        <div className='text-gray-600'>Blogs list placeholder.</div>
      </Card>
    </div>
  );
}
