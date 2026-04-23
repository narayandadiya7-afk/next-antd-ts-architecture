"use client";

import React from "react";
import { Typography, Card, Button, Breadcrumb } from "antd";
import { HomeOutlined } from "@ant-design/icons";

const { Title } = Typography;

export default function MediaAchievementsPage() {
  return (
    <div className='space-y-6'>
      <Breadcrumb
        items={[
          { href: "/admin/dashboard", title: <HomeOutlined /> },
          { href: "/admin/media", title: "Business Assets" },
          { title: "Achievements" },
        ]}
      />

      <div className='flex items-center justify-between'>
        <div>
          <Title
            level={2}
            className='!mb-2'
          >
            Achievements
          </Title>
          <p className='text-gray-600'>
            Manage company achievements and awards.
          </p>
        </div>
        <Button type='primary'>Add Achievement</Button>
      </div>

      <Card>
        <div className='text-gray-600'>Achievements list placeholder.</div>
      </Card>
    </div>
  );
}
