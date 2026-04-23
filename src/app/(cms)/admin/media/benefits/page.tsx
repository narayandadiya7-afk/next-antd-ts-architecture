"use client";

import React from "react";
import { Typography, Card, Button, Breadcrumb } from "antd";
import { HomeOutlined } from "@ant-design/icons";

const { Title } = Typography;

export default function MediaBenefitsPage() {
  return (
    <div className='space-y-6'>
      <Breadcrumb
        items={[
          { href: "/admin/dashboard", title: <HomeOutlined /> },
          { href: "/admin/media", title: "Business Assets" },
          { title: "Benefits" },
        ]}
      />

      <div className='flex items-center justify-between'>
        <div>
          <Title
            level={2}
            className='!mb-2'
          >
            Benefits
          </Title>
          <p className='text-gray-600'>
            Manage benefits and value propositions.
          </p>
        </div>
        <Button type='primary'>Add Benefit</Button>
      </div>

      <Card>
        <div className='text-gray-600'>Benefits list placeholder.</div>
      </Card>
    </div>
  );
}
