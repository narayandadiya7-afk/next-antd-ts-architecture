"use client";

import React from "react";
import { Typography, Card, Button, Breadcrumb } from "antd";
import { HomeOutlined } from "@ant-design/icons";

const { Title } = Typography;

export default function MediaEventsPage() {
  return (
    <div className='space-y-6'>
      <Breadcrumb
        items={[
          { href: "/admin/dashboard", title: <HomeOutlined /> },
          { href: "/admin/media", title: "Business Assets" },
          { title: "Events" },
        ]}
      />

      <div className='flex items-center justify-between'>
        <div>
          <Title
            level={2}
            className='!mb-2'
          >
            Events
          </Title>
          <p className='text-gray-600'>Manage events and webinars.</p>
        </div>
        <Button type='primary'>Create Event</Button>
      </div>

      <Card>
        <div className='text-gray-600'>Events list placeholder.</div>
      </Card>
    </div>
  );
}
