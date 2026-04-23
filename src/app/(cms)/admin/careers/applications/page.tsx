"use client";

import React from "react";
import { Typography, Card, Table, Button, Breadcrumb } from "antd";
import { HomeOutlined } from "@ant-design/icons";

const { Title } = Typography;

export default function ApplicationsPage() {
  return (
    <div className='space-y-6'>
      <Breadcrumb
        items={[
          { href: "/admin/dashboard", title: <HomeOutlined /> },
          { href: "/admin/careers", title: "Careers" },
          { title: "Applications" },
        ]}
      />

      <div className='flex items-center justify-between'>
        <div>
          <Title
            level={2}
            className='!mb-2'
          >
            Applications
          </Title>
          <p className='text-gray-600'>
            View and manage candidate applications.
          </p>
        </div>
        <Button type='default'>Export</Button>
      </div>

      <Card>
        <div className='text-gray-600'>
          Applications list placeholder (implement table/list here).
        </div>
      </Card>
    </div>
  );
}
