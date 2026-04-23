"use client";

import React from "react";
import { Card, Row, Col, Statistic, Typography, Timeline, Table } from "antd";
import {
  FileTextOutlined,
  CheckCircleOutlined,
  EditOutlined,
  PictureOutlined,
} from "@ant-design/icons";

const { Title, Paragraph } = Typography;

export default function AdminDashboard() {
  // Sample data for recent activity
  const recentPosts = [
    {
      key: "1",
      title: "Getting Started with Next.js",
      status: "Published",
      date: "2024-01-15",
    },
    {
      key: "2",
      title: "About Our Company",
      status: "Draft",
      date: "2024-01-14",
    },
    {
      key: "3",
      title: "Contact Information",
      status: "Published",
      date: "2024-01-13",
    },
  ];

  const columns = [
    {
      title: "Title",
      dataIndex: "title",
      key: "title",
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (status: string) => (
        <span
          style={{
            color: status === "Published" ? "#52c41a" : "#faad14",
            fontWeight: "medium",
          }}
        >
          {status}
        </span>
      ),
    },
    {
      title: "Date",
      dataIndex: "date",
      key: "date",
    },
  ];

  return (
    <div>
      {/* Header */}
      <div style={{ marginBottom: "24px" }}>
       
        <Paragraph style={{ margin: "8px 0 0 0", color: "#6b7280" }}>
          Welcome to your content management dashboard
        </Paragraph>
      </div>

      {/* Stats Cards */}
      <Row
        gutter={[24, 24]}
        style={{ marginBottom: "32px" }}
      >
        <Col
          xs={24}
          sm={12}
          lg={6}
        >
          <Card>
            <Statistic
              title='Total Content'
              value={42}
              prefix={<FileTextOutlined style={{ color: "#3b82f6" }} />}
              valueStyle={{ color: "#1f2937" }}
            />
          </Card>
        </Col>
        <Col
          xs={24}
          sm={12}
          lg={6}
        >
          <Card>
            <Statistic
              title='Published'
              value={38}
              prefix={<CheckCircleOutlined style={{ color: "#10b981" }} />}
              valueStyle={{ color: "#10b981" }}
            />
          </Card>
        </Col>
        <Col
          xs={24}
          sm={12}
          lg={6}
        >
          <Card>
            <Statistic
              title='Draft'
              value={4}
              prefix={<EditOutlined style={{ color: "#f59e0b" }} />}
              valueStyle={{ color: "#f59e0b" }}
            />
          </Card>
        </Col>
        <Col
          xs={24}
          sm={12}
          lg={6}
        >
          <Card>
            <Statistic
              title='Media Files'
              value={126}
              prefix={<PictureOutlined style={{ color: "#8b5cf6" }} />}
              valueStyle={{ color: "#8b5cf6" }}
            />
          </Card>
        </Col>
      </Row>

      {/* Content Grid */}
      <Row gutter={[24, 24]}>
        {/* Recent Activity */}
        <Col
          xs={24}
          lg={12}
        >
          <Card
            title='Recent Activity'
            style={{ height: "400px" }}
            bodyStyle={{ height: "calc(100% - 57px)", overflow: "auto" }}
          >
            <Timeline
              items={[
                {
                  dot: <CheckCircleOutlined style={{ color: "#52c41a" }} />,
                  children: (
                    <div>
                      <div style={{ fontWeight: "medium" }}>
                        New blog post "Getting Started" was published
                      </div>
                      <div style={{ color: "#9ca3af", fontSize: "12px" }}>
                        2 hours ago
                      </div>
                    </div>
                  ),
                },
                {
                  dot: <EditOutlined style={{ color: "#3b82f6" }} />,
                  children: (
                    <div>
                      <div style={{ fontWeight: "medium" }}>
                        About page was updated
                      </div>
                      <div style={{ color: "#9ca3af", fontSize: "12px" }}>
                        1 day ago
                      </div>
                    </div>
                  ),
                },
                {
                  dot: <PictureOutlined style={{ color: "#8b5cf6" }} />,
                  children: (
                    <div>
                      <div style={{ fontWeight: "medium" }}>
                        New media files uploaded
                      </div>
                      <div style={{ color: "#9ca3af", fontSize: "12px" }}>
                        2 days ago
                      </div>
                    </div>
                  ),
                },
                {
                  dot: <FileTextOutlined style={{ color: "#f59e0b" }} />,
                  children: (
                    <div>
                      <div style={{ fontWeight: "medium" }}>
                        Contact page created as draft
                      </div>
                      <div style={{ color: "#9ca3af", fontSize: "12px" }}>
                        3 days ago
                      </div>
                    </div>
                  ),
                },
              ]}
            />
          </Card>
        </Col>

        {/* Recent Posts */}
        <Col
          xs={24}
          lg={12}
        >
          <Card
            title='Recent Content'
            style={{ height: "400px" }}
            bodyStyle={{ padding: 0 }}
          >
            <Table
              dataSource={recentPosts}
              columns={columns}
              pagination={false}
              size='small'
            />
          </Card>
        </Col>
      </Row>
    </div>
  );
}
