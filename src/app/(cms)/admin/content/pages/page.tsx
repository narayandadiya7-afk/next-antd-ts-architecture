"use client";

import React, { useEffect, useState } from "react";
import {
  Card,
  Table,
  Button,
  Space,
  Tag,
  Input,
  Dropdown,
  Modal,
  Form,
  Typography,
  Breadcrumb,
  Tooltip,
  Popconfirm,
  message,
} from "antd";
import {
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
  EyeOutlined,
  SearchOutlined,
  MoreOutlined,
  HomeOutlined,
  FileTextOutlined,
} from "@ant-design/icons";
import type { ColumnsType } from "antd/es/table";
import Link from "next/link";
import dayjs from "dayjs";
import { TFilterModel, TPage, TResponseModel } from "@/types";
import CustomModal from "@/components/cms/custom-modal";
import CustomDrawer from "@/components/cms/custom-drawer";
import PageForm from "./form";
import { eResultCode } from "@/lib/services/enum";
import useFetch from "@/hooks/useFetch";
import { DELETE_PAGE, GET_PAGE_LIST } from "@/lib/api/api.constanst";

const { Title } = Typography;
const { Search } = Input;

export default function ContentPagesPage() {
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [tableKey, setTableKey] = useState(0); // To force table re-render
  const [searchText, setSearchText] = useState("");
  const [data, setData] = useState<TPage[]>([]);
  const [form] = Form.useForm();

  const { post } = useFetch();

  const fetchData = async () => {
    try {
      setIsLoading(true);
      const requestPayload = {
        data: {
          currentPage: 1,
          pageSize: -1,
        },
      };
      const response: TResponseModel = await post(
        GET_PAGE_LIST,
        requestPayload
      );
      const { data, dataResponse, filterModel } = response;
      const { returnCode, description } = dataResponse;

      if (returnCode === eResultCode.SUCCESS) {
        setData(data.map((item: TPage) => ({ ...item, key: item.id })));
        setIsLoading(false);
      } else {
        message.error(description || "Failed to fetch data");
        setIsLoading(false);
      }
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (id: number | string) => {
    try {
      const response = await post(DELETE_PAGE, {
        data: { id: Number(id) },
      });

      if (response.dataResponse.returnCode === eResultCode.SUCCESS) {
        message.success("Page deleted successfully");
        fetchData();
      } else {
        message.error(
          response.dataResponse?.description || "Failed to delete page"
        );
      }
    } catch (error) {
      message.error("Failed to delete. Please try again.");
    }
  };
  useEffect(() => {
    fetchData();
  }, []);

  const columns: ColumnsType<TPage> = [
    {
      title: "Title",
      dataIndex: "title",
      key: "title",
      sorter: true,
      render: (text, record) => (
        <div>
          <div className='font-medium text-gray-900'>{text}</div>
          <div className='text-sm text-gray-500'>/{record.slug}</div>
        </div>
      ),
    },

    {
      title: "Last Updated",
      dataIndex: "updatedOn",
      key: "updatedOn",
      sorter: true,
      render: (date, record) => {
        return date ? (
          <span>{dayjs(date).format("DD MMM YYYY")}</span>
        ) : record?.createdOn ? (
          <span>{dayjs(record?.createdOn).format("DD MMM YYYY")}</span>
        ) : null;
      },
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
                key: "edit-content",
                icon: <FileTextOutlined />,
                label: (
                  <Link href={`/admin/content/pages/edit/${record.slug}`}>
                    <span>Edit Content</span>
                  </Link>
                ),
              },
              {
                key: "edit",
                label: (
                  <CustomDrawer
                    size='default'
                    trigger={
                      <div className='w-full px-0 text-left'>
                        <EditOutlined className='mr-2' />
                        Edit Details
                      </div>
                    }
                    component={PageForm}
                    componentProps={{
                      id: record.id,
                      onRefreshList: () => {
                        fetchData();
                      },
                    }}
                    title='Edit Page Details'
                  />
                ),
              },
              {
                key: "delete",
                label: (
                  <Popconfirm
                    title={`Are you sure you want to delete ${record.title?.toLowerCase()} page?`}
                    onConfirm={() => handleDelete(record.id)}
                    okText='Yes'
                    cancelText='No'
                    placement='topLeft'
                  >
                    <div className='w-full text-red-500'>
                      <DeleteOutlined className='mr-2' />
                      Delete
                    </div>
                  </Popconfirm>
                ),
              },
            ],
          }}
          trigger={["click"]}
          placement={"left" as any}
        >
          <Button
            type='text'
            icon={<MoreOutlined />}
            size='small'
            className='w-full'
          />
        </Dropdown>
      ),
    },
  ];

  const filteredPages = data.filter(
    (page) =>
      page.title.toLowerCase().includes(searchText.toLowerCase()) ||
      page.slug.toLowerCase().includes(searchText.toLowerCase())
  );

  return (
    <div className='space-y-6'>
      {/* Header */}
      <div className='flex items-center justify-between'>
        <div>
          <Title
            level={2}
            className='!mb-2'
          >
            Content Pages
          </Title>
          <p className='text-gray-600'>Manage your website pages and content</p>
        </div>

        <CustomDrawer
          trigger={
            <Button
              type='primary'
              icon={<PlusOutlined />}
              onClick={() => {
                form.resetFields();
              }}
            >
              Create Page
            </Button>
          }
          component={PageForm}
          componentProps={{
            id: 0,
            onRefreshList: () => {
              fetchData();
              setTableKey((prevKey: number) => prevKey + 1); // Force table to re-render
              setSearchText(""); // Reset search text
            },
          }}
          title='Create New Page'
          size='default'
        />
      </div>

      {/* Content */}
      <Card>
        {/* Filters */}
        <div className='mb-4 flex items-center justify-between'>
          <Search
            placeholder='Search pages...'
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
          key={tableKey} // Use tableKey to force re-render
          dataSource={filteredPages}
          loading={isLoading}
          pagination={{
            total: filteredPages.length,
            pageSize: 10,
            showSizeChanger: true,
            showQuickJumper: true,
            showTotal: (total, range) =>
              `${range[0]}-${range[1]} of ${total} pages`,
            position: ["bottomLeft"],
          }}
        />
      </Card>

      {/* <CustomModal
        isOpen={isModalVisible}
        onCancel={() => setIsModalVisible(false)}
        onOk={handleModalOk}
        width={600}
        style={{ top: 20 }}
        title={editingPage ? "Edit Page" : "Create New Page"}
      >
        <Form
          form={form}
          layout='vertical'
          className='mt-4'
        >
          <Form.Item
            name='title'
            label='Page Title'
            rules={[{ required: true, message: "Please enter page title" }]}
          >
            <Input placeholder='Enter page title' />
          </Form.Item>

          <Form.Item
            name='slug'
            label='URL Slug'
            rules={[{ required: true, message: "Please enter URL slug" }]}
          >
            <Input
              placeholder='page-url-slug'
              addonBefore='/'
            />
          </Form.Item>
        </Form>
      </CustomModal> */}
    </div>
  );
}
