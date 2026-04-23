"use client";

import React from "react";
import { Typography, Card, Button, Breadcrumb } from "antd";
import { HomeOutlined } from "@ant-design/icons";

const { Title } = Typography;

export default function MediaCaseStudiesPage() {
  return (
    <div className='space-y-6'>
      <Breadcrumb
        items={[
          { href: "/admin/dashboard", title: <HomeOutlined /> },
          { href: "/admin/media", title: "Media & Content" },
          { title: "Case Studies" },
        ]}
      />

      <div className='flex items-center justify-between'>
        <div>
          <Title
            level={2}
            className='!mb-2'
          >
            Case Studies
          </Title>
          <p className='text-gray-600'>
            Manage case studies and success stories.
          </p>
        </div>
        <Button type='primary'>Add Case Study</Button>
      </div>

      <Card>
        <div className='text-gray-600'>Case studies list placeholder.</div>
      </Card>
    </div>
  );
}
