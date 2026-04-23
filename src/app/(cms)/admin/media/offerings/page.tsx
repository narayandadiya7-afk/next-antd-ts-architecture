"use client";

import React from "react";
import { Typography, Card, Button, Breadcrumb } from "antd";
import { HomeOutlined } from "@ant-design/icons";

const { Title } = Typography;

export default function MediaOfferingsPage() {
  return (
    <div className='space-y-6'>
      <Breadcrumb
        items={[
          { href: "/admin/dashboard", title: <HomeOutlined /> },
          { href: "/admin/media", title: "Media & Content" },
          { title: "Offerings" },
        ]}
      />

      <div className='flex items-center justify-between'>
        <div>
          <Title
            level={2}
            className='!mb-2'
          >
            Offerings
          </Title>
          <p className='text-gray-600'>Manage product/service offerings.</p>
        </div>
        <Button type='primary'>Add Offering</Button>
      </div>

      <Card>
        <div className='text-gray-600'>Offerings list placeholder.</div>
      </Card>
    </div>
  );
}
