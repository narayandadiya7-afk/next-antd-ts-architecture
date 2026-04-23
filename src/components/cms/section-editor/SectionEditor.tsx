"use client";
import React, { useCallback, useMemo } from "react";
import {
  Card,
  Form,
  Input,
  Button,
  Space,
  Upload,
  Collapse,
  Select,
  Row,
  Col,
  Typography,
  Divider,
  Popconfirm,
} from "antd";
import {
  PlusOutlined,
  DeleteOutlined,
  UpOutlined,
  DownOutlined,
  DragOutlined,
  FileImageOutlined,
  UploadOutlined,
} from "@ant-design/icons";
import dynamic from "next/dynamic";
import { PageSection, ContentItem } from "@/types/pageContent";

// Dynamically import ReactQuill to avoid SSR issues
const ReactQuill = dynamic(() => import("react-quill"), {
  ssr: false,
  loading: () => (
    <div className='border rounded p-4 text-center text-gray-500'>
      Loading editor...
    </div>
  ),
});

import "react-quill/dist/quill.snow.css";

const { Panel } = Collapse;
const { Title, Text } = Typography;
const { TextArea } = Input;

interface SectionEditorProps {
  section: PageSection;
  onUpdate: (section: PageSection) => void;
  onDelete: () => void;
  onMoveUp: () => void;
  onMoveDown: () => void;
  canMoveUp: boolean;
  canMoveDown: boolean;
}

// React Quill configuration
const quillModules = {
  toolbar: [
    [{ header: [2, 3, 4, false] }],
    ["bold", "italic", "underline"],
    ["blockquote", "code-block"],
    [{ list: "ordered" }, { list: "bullet" }],
    ["link", "image"],
    ["clean"],
  ],
};

const SectionEditor: React.FC<SectionEditorProps> = ({
  section,
  onUpdate,
  onDelete,
  onMoveUp,
  onMoveDown,
  canMoveUp,
  canMoveDown,
}) => {
  const updateSection = useCallback(
    (field: keyof PageSection, value: any) => {
      onUpdate({
        ...section,
        [field]: value,
      });
    },
    [section, onUpdate]
  );

  const updateContent = useCallback(
    (index: number, field: keyof ContentItem, value: any) => {
      const updatedContents = [...section.contents];
      updatedContents[index] = {
        ...updatedContents[index],
        [field]: value,
      };
      updateSection("contents", updatedContents);
    },
    [section.contents, updateSection]
  );

  const addContentItem = useCallback(() => {
    const newContent: ContentItem = {
      title: "",
      description: "",
      image: "",
      link: "",
    };
    updateSection("contents", [...section.contents, newContent]);
  }, [section.contents, updateSection]);

  const removeContentItem = useCallback(
    (index: number) => {
      const updatedContents = section.contents.filter((_, i) => i !== index);
      updateSection("contents", updatedContents);
    },
    [section.contents, updateSection]
  );

  const handleDescriptionChange = useCallback(
    (content: string) => {
      updateSection("description", content);
    },
    [updateSection]
  );

 

  return (
    <Card
      className='mb-4 section-editor'
      title={
        <div className='flex items-center justify-between'>
          <div className='flex items-center space-x-2'>
            <DragOutlined className='text-gray-400 cursor-move' />
            <span className='text-lg'>
            
              {section.title || "Untitled Section"}
            </span>
            <Text
              type='secondary'
              className='text-xs'
            >
              Position: {section.position}
            </Text>
          </div>
          <Space>
            <Button
              size='small'
              icon={<UpOutlined />}
              onClick={onMoveUp}
              disabled={!canMoveUp}
              title='Move Up'
            />
            <Button
              size='small'
              icon={<DownOutlined />}
              onClick={onMoveDown}
              disabled={!canMoveDown}
              title='Move Down'
            />
            <Popconfirm
              title='Are you sure you want to delete this section?'
              onConfirm={onDelete}
              okText='Yes'
              cancelText='No'
            >
              <Button
                size='small'
                icon={<DeleteOutlined />}
                danger
                title='Delete Section'
              />
            </Popconfirm>
          </Space>
        </div>
      }
    >
      <div className='space-y-6'>
        {/* Section Basic Info */}
        <Row gutter={16}>
          <Col span={12}>
            <div className='mb-2'>
              <Text strong>Section Title</Text>
            </div>
            <Input
              placeholder='Enter section title'
              value={section.title}
              onChange={(e) => updateSection("title", e.target.value)}
              size='large'
            />
          </Col>
          {/* <Col span={12}>
            <div className='mb-2'>
              <Text strong>Section Type</Text>
            </div>
            <Select
              placeholder='Select section type'
              value={section.type}
              onChange={(value) => updateSection("type", value)}
              size='large'
              className='w-full'
              options={[
                { value: "hero", label: "🎯 Hero Section" },
                { value: "about", label: "👥 About Section" },
                { value: "services", label: "⚙️ Services Section" },
                { value: "contact", label: "📞 Contact Section" },
                { value: "custom", label: "📄 Custom Section" },
              ]}
            />
          </Col> */}
        </Row>

        <Row gutter={16}>
          <Col span={24}>
            <div className='mb-2'>
              <Text strong>Short Description</Text>
            </div>
            <Input
              placeholder='Brief description for admin reference'
              value={section.shortDescription}
              onChange={(e) =>
                updateSection("shortDescription", e.target.value)
              }
              size='large'
            />
          </Col>
        </Row>

        <div>
          <div className='mb-2'>
            <Text strong>Section Description</Text>
          </div>
          <div className='rich-text-editor'>
            <ReactQuill
              theme='snow'
              value={section.description}
              onChange={handleDescriptionChange}
              modules={quillModules}
              placeholder='Enter section description...'
            />
          </div>
        </div>

        {/* Images */}
        <Row gutter={16}>
          <Col span={12}>
            <div className='mb-2'>
              <Text strong>Main Image</Text>
            </div>
            <Upload
              listType='picture-card'
              maxCount={1}
              beforeUpload={() => false}
              accept='image/*'
              fileList={
                section.mainImage
                  ? [
                      {
                        uid: "-1",
                        name: "main-image",
                        status: "done",
                        url: section.mainImage,
                      },
                    ]
                  : []
              }
              onChange={(info) => {
                const file = info.fileList[0];
                updateSection("mainImage", file ? file.url || "" : "");
              }}
            >
              <div>
                <FileImageOutlined />
                <div style={{ marginTop: 8 }}>Main Image</div>
              </div>
            </Upload>
          </Col>
          <Col span={12}>
            <div className='mb-2'>
              <Text strong>Background Image</Text>
            </div>
            <Upload
              listType='picture-card'
              maxCount={1}
              beforeUpload={() => false}
              accept='image/*'
              fileList={
                section.backgroundImage
                  ? [
                      {
                        uid: "-1",
                        name: "bg-image",
                        status: "done",
                        url: section.backgroundImage,
                      },
                    ]
                  : []
              }
              onChange={(info) => {
                const file = info.fileList[0];
                updateSection("backgroundImage", file ? file.url || "" : "");
              }}
            >
              <div>
                <UploadOutlined />
                <div style={{ marginTop: 8 }}>Background</div>
              </div>
            </Upload>
          </Col>
        </Row>

        <Divider orientation='left'>Content Items</Divider>

        {/* Content Items */}
        <div className='space-y-4'>
          {section.contents.map((content, index) => (
            <Card
              key={index}
              size='small'
              className='bg-gray-50'
              title={`Content Item ${index + 1}`}
              extra={
                <Button
                  size='small'
                  icon={<DeleteOutlined />}
                  onClick={() => removeContentItem(index)}
                  danger
                  type='text'
                />
              }
            >
              <Row gutter={12}>
                <Col span={12}>
                  <div className='mb-2'>
                    <Text>Title</Text>
                  </div>
                  <Input
                    placeholder='Content title'
                    value={content.title}
                    onChange={(e) =>
                      updateContent(index, "title", e.target.value)
                    }
                  />
                </Col>
                <Col span={12}>
                  <div className='mb-2'>
                    <Text>Link</Text>
                  </div>
                  <Input
                    placeholder='Optional link URL'
                    value={content.link}
                    onChange={(e) =>
                      updateContent(index, "link", e.target.value)
                    }
                  />
                </Col>
              </Row>

              <div className='mt-3'>
                <div className='mb-2'>
                  <Text>Description</Text>
                </div>
                <div className='rich-text-editor'>
                  <ReactQuill
                    theme='snow'
                    value={content.description}
                    onChange={(desc) =>
                      updateContent(index, "description", desc)
                    }
                    modules={quillModules}
                    placeholder='Content description...'
                  />
                </div>
              </div>

              <div className='mt-3'>
                <div className='mb-2'>
                  <Text>Image</Text>
                </div>
                <Upload
                  listType='picture'
                  maxCount={1}
                  beforeUpload={() => false}
                  accept='image/*'
                  fileList={
                    content.image
                      ? [
                          {
                            uid: `${index}-1`,
                            name: "content-image",
                            status: "done",
                            url: content.image,
                          },
                        ]
                      : []
                  }
                  onChange={(info) => {
                    const file = info.fileList[0];
                    updateContent(index, "image", file ? file.url || "" : "");
                  }}
                >
                  <Button
                    icon={<UploadOutlined />}
                    size='small'
                  >
                    Upload Image
                  </Button>
                </Upload>
              </div>
            </Card>
          ))}

          <Button
            type='dashed'
            icon={<PlusOutlined />}
            onClick={addContentItem}
            className='w-full'
            size='large'
          >
            Add Content Item
          </Button>
        </div>
      </div>
    </Card>
  );
};

export default React.memo(SectionEditor);
