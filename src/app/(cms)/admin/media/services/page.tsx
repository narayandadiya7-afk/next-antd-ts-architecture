"use client";

import React from "react";
import { Typography, Card, Button, Breadcrumb } from "antd";
import { HomeOutlined } from "@ant-design/icons";

const { Title } = Typography;

export default function MediaServicesPage() {
  return (
    <div className='space-y-6'>
      <Breadcrumb
        items={[
          { href: "/admin/dashboard", title: <HomeOutlined /> },
          { href: "/admin/media", title: "Media & Content" },
          { title: "Services" },
        ]}
      />

      <div className='flex items-center justify-between'>
        <div>
          <Title
            level={2}
            className='!mb-2'
          >
            Services
          </Title>
          <p className='text-gray-600'>Manage services content and details.</p>
        </div>
        <Button type='primary'>Add Service</Button>
      </div>

      <Card>
        <div className='text-gray-600'>Services list placeholder.</div>
      </Card>
    </div>
  );
}
