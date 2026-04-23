"use client";
import React, { useState, useMemo } from "react";
import { Card, Form, Input, Row, Col, Typography, Collapse } from "antd";
import { FileImageOutlined } from "@ant-design/icons";
import Image from "next/image";
import { useEditPageContext } from "../layout";
import FileUploadComponent from "@/components/cms/file-upload/FileUploadComponent";

const { Title } = Typography;

export default function HomePage() {
  const { pageData, form, handleImageRemove } = useEditPageContext();

  // Parse existing content
  const existingContent = useMemo(
    () =>
      pageData?.content
        ? typeof pageData.content === "string"
          ? JSON.parse(pageData.content)
          : pageData.content
        : {},
    [pageData?.content]
  );

  // Initialize form with existing content
  React.useEffect(() => {
    if (existingContent && Object.keys(existingContent).length > 0) {
      form.setFieldsValue({
        ...form.getFieldsValue(),
        content: existingContent,
      });
    }
  }, [pageData?.content, form, existingContent]);

  // Handle file upload for banner images
  const handleImageChange = (fieldName: string, url: string) => {
    const currentContent = form.getFieldValue("content") || {};
    form.setFieldsValue({
      content: {
        ...currentContent,
        [fieldName]: url,
      },
    });
  };

  console.log(form.getFieldValue("content"));
  return (
    <Collapse
      defaultActiveKey={["banner"]}
      className='mb-6'
      items={[
        {
          key: "banner",
          label: (
            <span className='text-base font-medium'>
              <FileImageOutlined className='mr-2' />
              Banner Section
            </span>
          ),
          children: (
            <div className='pt-4'>
              {[1, 2, 3, 4, 5].map((index) => {
                const imageFieldName = `banner_${index}_image`;
                const textFieldName = `banner_${index}_text`;
                const linkFieldName = `banner_redirect_${index}_link`;
                const currentImageUrl =
                  form.getFieldValue(["content", imageFieldName]) ||
                  existingContent[imageFieldName] ||
                  "";

                return (
                  <Card
                    key={index}
                    className='!mb-4'
                    size='small'
                  >
                    <div className='mb-4'>
                      <Title
                        level={5}
                        className='mb-4 text-gray-700'
                      >
                        Banner {index}
                      </Title>
                    </div>

                    <Row
                      gutter={16}
                      className='mb-4'
                    >
                      <Col span={24}>
                        <Form.Item
                          name={["content", imageFieldName]}
                          label='Banner Image'
                          initialValue={existingContent[imageFieldName] || ""}
                        >
                          <FileUploadComponent
                            value={currentImageUrl}
                            onChange={(url) =>
                              handleImageChange(imageFieldName, url)
                            }
                            onRemove={() =>
                              handleImageRemove(
                                imageFieldName,
                                existingContent[imageFieldName]
                              )
                            }
                            // placeholder='Upload banner image (JPG, PNG, WebP - Max 5MB)'
                            buttonText='Upload Banner'
                            maxSize={5}
                            previewSize={{ width: 300, height: 150 }}
                            uploadOptions={{
                              existingPath:
                                existingContent[imageFieldName] || "",
                            }}
                          />
                        </Form.Item>
                      </Col>
                    </Row>

                    <Row gutter={16}>
                      <Col span={12}>
                        <Form.Item
                          name={["content", textFieldName]}
                          label='Banner Text'
                          initialValue={existingContent[textFieldName] || ""}
                        >
                          <Input
                            placeholder='Enter banner text'
                            size='large'
                          />
                        </Form.Item>
                      </Col>
                      <Col span={12}>
                        <Form.Item
                          name={["content", linkFieldName]}
                          label='Redirect Link'
                          initialValue={existingContent[linkFieldName] || ""}
                        >
                          <Input
                            placeholder='Enter link URL'
                            size='large'
                          />
                        </Form.Item>
                      </Col>
                    </Row>
                  </Card>
                );
              })}
            </div>
          ),
        },
      ]}
    />
  );
}
