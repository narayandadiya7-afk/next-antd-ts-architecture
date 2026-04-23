"use client";

import React from "react";
import { Typography, Card, Button, Breadcrumb } from "antd";
import { HomeOutlined } from "@ant-design/icons";

const { Title } = Typography;

export default function MediaNewsPage() {
  return (
    <div className='space-y-6'>
      <Breadcrumb
        items={[
          { href: "/admin/dashboard", title: <HomeOutlined /> },
          { href: "/admin/media", title: "Media & Content" },
          { title: "News" },
        ]}
      />

      <div className='flex items-center justify-between'>
        <div>
          <Title
            level={2}
            className='!mb-2'
          >
            News
          </Title>
          <p className='text-gray-600'>Manage news articles and releases.</p>
        </div>
        <Button type='primary'>Create News</Button>
      </div>

      <Card>
        <div className='text-gray-600'>News list placeholder.</div>
      </Card>
    </div>
  );
}
