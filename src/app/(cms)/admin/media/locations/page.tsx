"use client";

import React from "react";
import { Typography, Card, Button, Breadcrumb } from "antd";
import { HomeOutlined } from "@ant-design/icons";

const { Title } = Typography;

export default function MediaLocationsPage() {
  return (
    <div className='space-y-6'>
      <Breadcrumb
        items={[
          { href: "/admin/dashboard", title: <HomeOutlined /> },
          { href: "/admin/media", title: "Business Assets" },
          { title: "Locations" },
        ]}
      />

      <div className='flex items-center justify-between'>
        <div>
          <Title
            level={2}
            className='!mb-2'
          >
            Locations
          </Title>
          <p className='text-gray-600'>Manage office and service locations.</p>
        </div>
        <Button type='primary'>Add Location</Button>
      </div>

      <Card>
        <div className='text-gray-600'>Locations list placeholder.</div>
      </Card>
    </div>
  );
}
