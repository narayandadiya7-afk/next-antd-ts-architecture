"use client";

import React from "react";
import { Typography, Card, Table, Button, Breadcrumb } from "antd";
import { HomeOutlined } from "@ant-design/icons";

const { Title } = Typography;

export default function OpeningsPage() {
  return (
    <div className='space-y-6'>
      <Breadcrumb
        items={[
          { href: "/admin/dashboard", title: <HomeOutlined /> },
          { href: "/admin/careers", title: "Careers" },
          { title: "Openings" },
        ]}
      />

      <div className='flex items-center justify-between'>
        <div>
          <Title
            level={2}
            className='!mb-2'
          >
            Job Openings
          </Title>
          <p className='text-gray-600'>Manage job openings and roles.</p>
        </div>
        <Button type='primary'>Create Opening</Button>
      </div>

      <Card>
        <div className='text-gray-600'>
          Job openings list placeholder (implement table/list here).
        </div>
      </Card>
    </div>
  );
}
