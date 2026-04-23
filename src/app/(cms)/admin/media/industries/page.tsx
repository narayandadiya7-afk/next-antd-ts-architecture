"use client";

import React from "react";
import { Typography, Card, Button, Breadcrumb } from "antd";
import { HomeOutlined } from "@ant-design/icons";

const { Title } = Typography;

export default function MediaIndustriesPage() {
  return (
    <div className='space-y-6'>
      <Breadcrumb
        items={[
          { href: "/admin/dashboard", title: <HomeOutlined /> },
          { href: "/admin/media", title: "Business Assets" },
          { title: "Industries" },
        ]}
      />

      <div className='flex items-center justify-between'>
        <div>
          <Title
            level={2}
            className='!mb-2'
          >
            Industries
          </Title>
          <p className='text-gray-600'>Manage industry-specific content.</p>
        </div>
        <Button type='primary'>Add Industry</Button>
      </div>

      <Card>
        <div className='text-gray-600'>Industries list placeholder.</div>
      </Card>
    </div>
  );
}
