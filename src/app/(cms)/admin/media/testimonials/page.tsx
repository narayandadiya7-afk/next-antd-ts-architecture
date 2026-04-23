"use client";

import React from "react";
import { Typography, Card, Button, Breadcrumb } from "antd";
import { HomeOutlined } from "@ant-design/icons";

const { Title } = Typography;

export default function MediaTestimonialsPage() {
  return (
    <div className='space-y-6'>
      <Breadcrumb
        items={[
          { href: "/admin/dashboard", title: <HomeOutlined /> },
          { href: "/admin/media", title: "Business Assets" },
          { title: "Testimonials" },
        ]}
      />

      <div className='flex items-center justify-between'>
        <div>
          <Title
            level={2}
            className='!mb-2'
          >
            Testimonials
          </Title>
          <p className='text-gray-600'>
            Manage customer testimonials and quotes.
          </p>
        </div>
        <Button type='primary'>Add Testimonial</Button>
      </div>

      <Card>
        <div className='text-gray-600'>Testimonials list placeholder.</div>
      </Card>
    </div>
  );
}
