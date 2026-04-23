"use client";

import React from "react";
import { Typography, Card, Button, Breadcrumb } from "antd";
import { HomeOutlined } from "@ant-design/icons";

const { Title } = Typography;

export default function MediaSolutionsPage() {
  return (
    <div className='space-y-6'>
      <Breadcrumb
        items={[
          { href: "/admin/dashboard", title: <HomeOutlined /> },
          { href: "/admin/media", title: "Media & Content" },
          { title: "Solutions" },
        ]}
      />

      <div className='flex items-center justify-between'>
        <div>
          <Title
            level={2}
            className='!mb-2'
          >
            Solutions
          </Title>
          <p className='text-gray-600'>Manage solutions and product stacks.</p>
        </div>
        <Button type='primary'>Add Solution</Button>
      </div>

      <Card>
        <div className='text-gray-600'>Solutions list placeholder.</div>
      </Card>
    </div>
  );
}
