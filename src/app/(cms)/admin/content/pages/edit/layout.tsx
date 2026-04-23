"use client";
import React, { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  Card,
  Form,
  Button,
  message,
  Spin,
  Typography,
  Space,
  Row,
  Col,
  Select,
  Input,
  Breadcrumb,
  Collapse,
} from "antd";
import {
  SaveOutlined,
  EyeOutlined,
  ArrowLeftOutlined,
  HomeOutlined,
  SettingOutlined,
  FileTextOutlined,
} from "@ant-design/icons";
import { AdminRoutes, Routes } from "@/lib/services/constants";
import useFetch from "@/hooks/useFetch";
import {
  ADD_EDIT_PAGE,
  GET_SPECIFIC_PAGE,
  DELETE_FILE,
} from "@/lib/api/api.constanst";
import { GET_PAGE_BY_SLUG } from "../../../../../../lib/api/api.constanst";
import { eResultCode } from "@/lib/services/enum";
import { TPage } from "@/types";

const { Title } = Typography;
const { TextArea } = Input;

interface EditPageLayoutProps {
  children: React.ReactNode;
}

export interface EditPageContextValue {
  pageData: TPage | null;
  form: any;
  saving: boolean;
  handleSave: (values: any) => Promise<void>;
  handlePreview: () => void;
  handleImageRemove: (
    fieldName: string,
    currentImagePath?: string
  ) => Promise<void>;
}

const EditPageContext = React.createContext<EditPageContextValue | null>(null);

export const useEditPageContext = () => {
  const context = React.useContext(EditPageContext);
  if (!context) {
    throw new Error("useEditPageContext must be used within EditPageLayout");
  }
  return context;
};

export default function EditPageLayout({ children }: EditPageLayoutProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [pageData, setPageData] = useState<TPage | null>(null);
  const { post } = useFetch();

  // Extract page slug from pathname
  const pageSlug = pathname.split("/").pop() || "";

  useEffect(() => {
    if (pageSlug) {
      fetchPageData();
    }
  }, [pageSlug]);

  const fetchPageData = async () => {
    try {
      setLoading(true);

      const response = await post(GET_PAGE_BY_SLUG, {
        data: { slug: pageSlug },
      });

      const { data, dataResponse, filterModel } = response;
      const { returnCode, description } = dataResponse;

      if (returnCode === eResultCode.SUCCESS) {
        setPageData(data);

        // TODO::Populate form with basic page info
      } else {
        throw new Error("No data received from API");
      }
    } catch (error) {
      message.error("Failed to fetch page data");
      console.error("Error fetching page data:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async (values: any) => {
    try {
      setSaving(true);

      const payload = {
        data: {
          id: pageData?.id || 0,
          meta_title: values.meta_title,
          meta_description: values.meta_description,
          // Content will be passed from the specific page component
          content: values.content
            ? JSON.stringify(values.content)
            : JSON.stringify({}),
        },
      };

      const response = await post(ADD_EDIT_PAGE, payload);
      const { data, dataResponse, filterModel } = response;
      const { returnCode, description } = dataResponse;

      if (returnCode === eResultCode.SUCCESS) {
        message.success("Page content updated successfully!");
        await fetchPageData(); // Refresh the data
      } else {
        throw new Error("Failed to save page");
      }
    } catch (error) {
      message.error("Failed to save page content");
      console.error("Error saving page:", error);
    } finally {
      setSaving(false);
    }
  };

  const handlePreview = () => {
    const previewUrl = `/preview/${pageData?.slug || pageSlug}`;
    window.open(previewUrl, "_blank");
  };

  // Handle image removal with API call to delete the file and save to database
  const handleImageRemove = async (
    fieldName: string,
    currentImagePath?: string
  ) => {
    try {
      // Remove from form first
      const currentContent = form.getFieldValue("content") || {};
      const updatedContent = {
        ...currentContent,
        [fieldName]: "",
      };

      form.setFieldsValue({
        content: updatedContent,
      });

      // If there's an existing image path, delete it from server
      if (currentImagePath) {
        const deleteResponse = await post(DELETE_FILE, {
          data: {
            path: currentImagePath,
          },
        });

        if (deleteResponse.dataResponse.returnCode !== eResultCode.SUCCESS) {
          console.warn(
            "Failed to remove image from server, but will still update database"
          );
          message.warning("Image file deletion failed but updating database");
        }
      }

      // Save the updated content to database
      const payload = {
        data: {
          id: pageData?.id || 0,
          meta_title: form.getFieldValue("meta_title"),
          meta_description: form.getFieldValue("meta_description"),
          content: JSON.stringify(updatedContent),
        },
      };

      const saveResponse = await post(ADD_EDIT_PAGE, payload);

      if (saveResponse.dataResponse.returnCode === eResultCode.SUCCESS) {
        await fetchPageData(); // Refresh the data
      } else {
        throw new Error("Failed to save updated content to database");
      }
    } catch (error) {
      console.error("Error removing image:", error);
      message.error("Failed to remove image and update page content");

      // Revert form changes on error
      const currentContent = form.getFieldValue("content") || {};
      form.setFieldsValue({
        content: {
          ...currentContent,
          [fieldName]: currentImagePath || "",
        },
      });
    }
  };

  const contextValue: EditPageContextValue = {
    pageData,
    form,
    saving,
    handleSave,
    handlePreview,
    handleImageRemove,
  };

  if (loading) {
    return (
      <div className='flex items-center justify-center h-64'>
        <Spin
          size='large'
          tip='Loading page content...'
        />
      </div>
    );
  }

  return (
    <EditPageContext.Provider value={contextValue}>
      <div className='p-6'>
        {/* Header Section */}
        <div className='mb-6'>
          <Breadcrumb
            items={[
              {
                href: AdminRoutes.DASHBOARD,
                title: <HomeOutlined />,
              },
              {
                href: AdminRoutes.CONTENT_PAGES,
                title: "Pages",
              },
              {
                title: pageData?.title || "Edit Page",
              },
            ]}
          />

          <div className='mt-4 flex justify-between items-start'>
            <div>
              <Title
                level={2}
                className='mb-2'
              >
                Edit {pageData?.title} Page
              </Title>
              <p className='text-gray-600'>
                Customize the content and settings for this page.
              </p>
            </div>

            <Space>
              <Button
                icon={<ArrowLeftOutlined />}
                onClick={() => router.push(AdminRoutes.CONTENT_PAGES)}
              >
                Back to Pages
              </Button>
              <Button
                icon={<EyeOutlined />}
                onClick={handlePreview}
                disabled={!pageData}
              >
                Preview
              </Button>
            </Space>
          </div>
        </div>

        {/* Page-specific Form */}
        <Form
          form={form}
          layout='vertical'
          onFinish={handleSave}
          className='w-full'
        >
          <Collapse
            defaultActiveKey={["content"]}
            className='mb-6'
            items={[
              {
                key: "meta",
                label: (
                  <span className='text-base font-medium'>
                    <SettingOutlined className='mr-2' />
                    Meta Information & SEO Settings
                  </span>
                ),
                children: (
                  <div className='pt-4'>
                    <Row gutter={16}>
                      <Col span={12}>
                        <Form.Item
                          name='meta_title'
                          label='Meta Title'
                        >
                          <Input
                            placeholder='SEO meta title (50-60 characters)'
                            size='large'
                            showCount
                            maxLength={60}
                          />
                        </Form.Item>
                      </Col>
                      <Col span={12}>
                        <Form.Item
                          name='meta_keywords'
                          label='Meta Keywords'
                        >
                          <Input
                            placeholder='keyword1, keyword2, keyword3'
                            size='large'
                          />
                        </Form.Item>
                      </Col>
                    </Row>

                    <Row gutter={16}>
                      <Col span={24}>
                        <Form.Item
                          name='meta_description'
                          label='Meta Description'
                        >
                          <TextArea
                            placeholder='SEO meta description (150-160 characters)'
                            rows={3}
                            size='large'
                            showCount
                            maxLength={160}
                          />
                        </Form.Item>
                      </Col>
                    </Row>

                    <Row gutter={16}>
                      <Col span={12}>
                        <Form.Item
                          name='og_title'
                          label='Open Graph Title'
                        >
                          <Input
                            placeholder='Social media title'
                            size='large'
                          />
                        </Form.Item>
                      </Col>
                      <Col span={12}>
                        <Form.Item
                          name='og_image'
                          label='Open Graph Image URL'
                        >
                          <Input
                            placeholder='https://example.com/image.jpg'
                            size='large'
                          />
                        </Form.Item>
                      </Col>
                    </Row>

                    <Row gutter={16}>
                      <Col span={24}>
                        <Form.Item
                          name='og_description'
                          label='Open Graph Description'
                        >
                          <TextArea
                            placeholder='Social media description'
                            rows={2}
                            size='large'
                            showCount
                            maxLength={300}
                          />
                        </Form.Item>
                      </Col>
                    </Row>
                  </div>
                ),
              },
              {
                key: "content",
                label: (
                  <span className='text-base font-medium'>
                    <FileTextOutlined className='mr-2' />
                    Page Content
                  </span>
                ),
                children: (
                  <div className='pt-4'>
                    {/* Page-specific content will be rendered here */}
                    {children}
                  </div>
                ),
              },
            ]}
          />

          {/* Save Actions - Common for all pages */}
          <div className='flex justify-end items-center pt-6 border-t mt-6'>
            <Space>
              <Button onClick={() => router.push(AdminRoutes.CONTENT_PAGES)}>
                Cancel
              </Button>
              <Button
                type='primary'
                icon={<SaveOutlined />}
                htmlType='submit'
                loading={saving}
              >
                Save Changes
              </Button>
            </Space>
          </div>
        </Form>
      </div>
    </EditPageContext.Provider>
  );
}
