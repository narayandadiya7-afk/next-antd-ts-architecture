"use client";

import React, { useState } from "react";
import {
  Card,
  Table,
  Button,
  Space,
  Tag,
  Input,
  Dropdown,
  Modal,
  Typography,
  Breadcrumb,
  Badge,
  Descriptions,
} from "antd";
import {
  EyeOutlined,
  DeleteOutlined,
  MailOutlined,
  SearchOutlined,
  MoreOutlined,
  HomeOutlined,
  CheckCircleOutlined,
  ClockCircleOutlined,
  ExclamationCircleOutlined,
} from "@ant-design/icons";
import type { ColumnsType } from "antd/es/table";

const { Title, Text } = Typography;
const { Search } = Input;
const { TextArea } = Input;

interface EnquiryData {
  key: string;
  id: string;
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  status: "new" | "read" | "responded" | "closed";
  createdAt: string;
  source: "website" | "contact-form" | "phone" | "email";
}

export default function EnquiriesPage() {
  const [selectedEnquiry, setSelectedEnquiry] = useState<EnquiryData | null>(
    null
  );
  const [isViewModalVisible, setIsViewModalVisible] = useState(false);
  const [searchText, setSearchText] = useState("");

  // Mock data
  const mockEnquiries: EnquiryData[] = [
    {
      key: "1",
      id: "ENQ001",
      name: "John Smith",
      email: "john.smith@example.com",
      phone: "+1 234 567 8900",
      subject: "Web Development Services",
      message:
        "I need a professional website for my business. Can you provide a quote?",
      status: "new",
      createdAt: "2024-02-25 10:30:00",
      source: "website",
    },
    {
      key: "2",
      id: "ENQ002",
      name: "Sarah Johnson",
      email: "sarah.j@example.com",
      subject: "Mobile App Development",
      message:
        "Looking for mobile app development services for iOS and Android. Please contact me.",
      status: "read",
      createdAt: "2024-02-24 14:15:00",
      source: "contact-form",
    },
    {
      key: "3",
      id: "ENQ003",
      name: "Mike Davis",
      email: "mike.davis@example.com",
      phone: "+1 987 654 3210",
      subject: "E-commerce Platform",
      message:
        "We need an e-commerce platform with payment gateway integration.",
      status: "responded",
      createdAt: "2024-02-23 09:45:00",
      source: "email",
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "new":
        return "red";
      case "read":
        return "orange";
      case "responded":
        return "blue";
      case "closed":
        return "green";
      default:
        return "default";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "new":
        return <ExclamationCircleOutlined />;
      case "read":
        return <ClockCircleOutlined />;
      case "responded":
      case "closed":
        return <CheckCircleOutlined />;
      default:
        return null;
    }
  };

  const getSourceColor = (source: string) => {
    switch (source) {
      case "website":
        return "blue";
      case "contact-form":
        return "green";
      case "phone":
        return "orange";
      case "email":
        return "purple";
      default:
        return "default";
    }
  };

  const handleView = (record: EnquiryData) => {
    setSelectedEnquiry(record);
    setIsViewModalVisible(true);
  };

  const handleStatusUpdate = (record: EnquiryData, newStatus: string) => {
    console.log("Updating status:", record.id, "to", newStatus);
    // Update status logic here
  };

  const handleDelete = (record: EnquiryData) => {
    Modal.confirm({
      title: "Delete Enquiry",
      content: `Are you sure you want to delete enquiry from ${record.name}?`,
      onOk() {
        console.log("Deleting enquiry:", record.id);
      },
    });
  };

  const columns: ColumnsType<EnquiryData> = [
    {
      title: "ID",
      dataIndex: "id",
      key: "id",
      width: 100,
      render: (text, record) => (
        <div className='flex items-center space-x-2'>
          <Text strong>{text}</Text>
          {record.status === "new" && <Badge status='processing' />}
        </div>
      ),
    },
    {
      title: "Contact Details",
      key: "contact",
      render: (_, record) => (
        <div>
          <div className='font-medium text-gray-900'>{record.name}</div>
          <div className='text-sm text-gray-500'>{record.email}</div>
          {record.phone && (
            <div className='text-sm text-gray-500'>{record.phone}</div>
          )}
        </div>
      ),
    },
    {
      title: "Subject",
      dataIndex: "subject",
      key: "subject",
      render: (text) => (
        <div
          className='max-w-xs truncate'
          title={text}
        >
          {text}
        </div>
      ),
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      filters: [
        { text: "New", value: "new" },
        { text: "Read", value: "read" },
        { text: "Responded", value: "responded" },
        { text: "Closed", value: "closed" },
      ],
      render: (status) => (
        <Tag
          color={getStatusColor(status)}
          icon={getStatusIcon(status)}
          className='capitalize'
        >
          {status}
        </Tag>
      ),
    },
    {
      title: "Source",
      dataIndex: "source",
      key: "source",
      render: (source) => (
        <Tag
          color={getSourceColor(source)}
          className='capitalize'
        >
          {source.replace("-", " ")}
        </Tag>
      ),
    },
    {
      title: "Date",
      dataIndex: "createdAt",
      key: "createdAt",
      sorter: true,
      render: (text) => new Date(text).toLocaleDateString(),
    },
    {
      title: "Actions",
      key: "actions",
      width: 120,
      render: (_, record) => (
        <Dropdown
          menu={{
            items: [
              {
                key: "view",
                icon: <EyeOutlined />,
                label: "View Details",
                onClick: () => handleView(record),
              },
              {
                key: "mark-read",
                label: "Mark as Read",
                disabled: record.status !== "new",
                onClick: () => handleStatusUpdate(record, "read"),
              },
              {
                key: "mark-responded",
                label: "Mark as Responded",
                disabled: record.status === "new",
                onClick: () => handleStatusUpdate(record, "responded"),
              },
              {
                key: "close",
                label: "Close",
                onClick: () => handleStatusUpdate(record, "closed"),
              },
              {
                type: "divider",
              },
              {
                key: "delete",
                icon: <DeleteOutlined />,
                label: "Delete",
                danger: true,
                onClick: () => handleDelete(record),
              },
            ],
          }}
          trigger={["click"]}
        >
          <Button
            type='text'
            icon={<MoreOutlined />}
          />
        </Dropdown>
      ),
    },
  ];

  const filteredEnquiries = mockEnquiries.filter(
    (enquiry) =>
      enquiry.name.toLowerCase().includes(searchText.toLowerCase()) ||
      enquiry.email.toLowerCase().includes(searchText.toLowerCase()) ||
      enquiry.subject.toLowerCase().includes(searchText.toLowerCase())
  );

  const newEnquiriesCount = mockEnquiries.filter(
    (e) => e.status === "new"
  ).length;

  return (
    <div className='space-y-6'>
      {/* Breadcrumb */}
      <Breadcrumb
        items={[
          {
            href: "/admin/dashboard",
            title: <HomeOutlined />,
          },
          {
            title: (
              <>
                <MailOutlined />
                <span>Enquiries</span>
              </>
            ),
          },
        ]}
      />

      {/* Header */}
      <div className='flex items-center justify-between'>
        <div>
          <Title
            level={2}
            className='!mb-2'
          >
            Enquiries
            {newEnquiriesCount > 0 && (
              <Badge
                count={newEnquiriesCount}
                className='ml-2'
              />
            )}
          </Title>
          <p className='text-gray-600'>
            Manage customer enquiries and contact requests
          </p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className='grid grid-cols-1 md:grid-cols-4 gap-4'>
        <Card>
          <div className='text-center'>
            <div className='text-2xl font-bold text-red-600'>
              {mockEnquiries.filter((e) => e.status === "new").length}
            </div>
            <div className='text-gray-600'>New</div>
          </div>
        </Card>
        <Card>
          <div className='text-center'>
            <div className='text-2xl font-bold text-orange-600'>
              {mockEnquiries.filter((e) => e.status === "read").length}
            </div>
            <div className='text-gray-600'>Read</div>
          </div>
        </Card>
        <Card>
          <div className='text-center'>
            <div className='text-2xl font-bold text-blue-600'>
              {mockEnquiries.filter((e) => e.status === "responded").length}
            </div>
            <div className='text-gray-600'>Responded</div>
          </div>
        </Card>
        <Card>
          <div className='text-center'>
            <div className='text-2xl font-bold text-green-600'>
              {mockEnquiries.filter((e) => e.status === "closed").length}
            </div>
            <div className='text-gray-600'>Closed</div>
          </div>
        </Card>
      </div>

      {/* Content */}
      <Card>
        {/* Filters */}
        <div className='mb-4'>
          <Search
            placeholder='Search enquiries...'
            allowClear
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            style={{ width: 300 }}
            prefix={<SearchOutlined />}
          />
        </div>

        {/* Table */}
        <Table
          columns={columns}
          dataSource={filteredEnquiries}
          pagination={{
            total: filteredEnquiries.length,
            pageSize: 10,
            showSizeChanger: true,
            showQuickJumper: true,
            showTotal: (total, range) =>
              `${range[0]}-${range[1]} of ${total} enquiries`,
          }}
        />
      </Card>

      {/* View Details Modal */}
      <Modal
        title='Enquiry Details'
        open={isViewModalVisible}
        onCancel={() => setIsViewModalVisible(false)}
        footer={[
          <Button
            key='close'
            onClick={() => setIsViewModalVisible(false)}
          >
            Close
          </Button>,
          <Button
            key='respond'
            type='primary'
            icon={<MailOutlined />}
            onClick={() => {
              // Open email client or response modal
              console.log("Respond to enquiry");
            }}
          >
            Respond
          </Button>,
        ]}
        width={800}
      >
        {selectedEnquiry && (
          <div className='space-y-6'>
            <Descriptions
              bordered
              column={2}
            >
              <Descriptions.Item
                label='Enquiry ID'
                span={1}
              >
                {selectedEnquiry.id}
              </Descriptions.Item>
              <Descriptions.Item
                label='Status'
                span={1}
              >
                <Tag
                  color={getStatusColor(selectedEnquiry.status)}
                  icon={getStatusIcon(selectedEnquiry.status)}
                >
                  {selectedEnquiry.status.toUpperCase()}
                </Tag>
              </Descriptions.Item>
              <Descriptions.Item
                label='Name'
                span={1}
              >
                {selectedEnquiry.name}
              </Descriptions.Item>
              <Descriptions.Item
                label='Email'
                span={1}
              >
                {selectedEnquiry.email}
              </Descriptions.Item>
              {selectedEnquiry.phone && (
                <Descriptions.Item
                  label='Phone'
                  span={1}
                >
                  {selectedEnquiry.phone}
                </Descriptions.Item>
              )}
              <Descriptions.Item
                label='Source'
                span={1}
              >
                <Tag color={getSourceColor(selectedEnquiry.source)}>
                  {selectedEnquiry.source.replace("-", " ").toUpperCase()}
                </Tag>
              </Descriptions.Item>
              {/* <Descriptions.Item
                label='Date'
                span={2}
              >
                {new Date(selectedEnquiry.createdAt).toLocaleString()}
              </Descriptions.Item> */}
              <Descriptions.Item
                label='Subject'
                span={2}
              >
                {selectedEnquiry.subject}
              </Descriptions.Item>
              <Descriptions.Item
                label='Message'
                span={2}
              >
                <div className='whitespace-pre-wrap bg-gray-50 p-3 rounded'>
                  {selectedEnquiry.message}
                </div>
              </Descriptions.Item>
            </Descriptions>
          </div>
        )}
      </Modal>
    </div>
  );
}
