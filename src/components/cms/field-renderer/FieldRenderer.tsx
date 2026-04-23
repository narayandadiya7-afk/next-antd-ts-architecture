'use client';
import React from 'react';
import { Form, Input, Select, Upload, Button } from 'antd';
import { UploadOutlined } from '@ant-design/icons';
import dynamic from 'next/dynamic';

// Dynamically import ReactQuill to avoid SSR issues
const ReactQuill = dynamic(() => import('react-quill'), {
  ssr: false,
  loading: () => <p>Loading editor...</p>,
});

// Import ReactQuill styles
import 'react-quill/dist/quill.snow.css';

const { TextArea } = Input;
const { Option } = Select;

interface FieldConfig {
  name: string;
  label: string;
  type: 'text' | 'textarea' | 'richtext' | 'image' | 'select';
  placeholder?: string;
  options?: { value: string; label: string }[];
  required?: boolean;
  rules?: any[];
}

interface FieldRendererProps {
  field: FieldConfig;
}

// React Quill configuration
const quillModules = {
  toolbar: [
    [{ 'header': [1, 2, 3, 4, 5, 6, false] }],
    ['bold', 'italic', 'underline', 'strike'],
    ['blockquote', 'code-block'],
    [{ 'list': 'ordered'}, { 'list': 'bullet' }],
    [{ 'script': 'sub'}, { 'script': 'super' }],
    [{ 'indent': '-1'}, { 'indent': '+1' }],
    [{ 'direction': 'rtl' }],
    [{ 'size': ['small', false, 'large', 'huge'] }],
    [{ 'color': [] }, { 'background': [] }],
    [{ 'font': [] }],
    [{ 'align': [] }],
    ['clean'],
    ['link', 'image', 'video']
  ],
};

const quillFormats = [
  'header', 'font', 'size',
  'bold', 'italic', 'underline', 'strike', 'blockquote',
  'list', 'bullet', 'indent',
  'link', 'image', 'video', 'code-block',
  'color', 'background', 'align', 'script'
];

const FieldRenderer: React.FC<FieldRendererProps> = ({ field }) => {
  const { name, label, type, placeholder, options, required, rules } = field;

  const defaultRules = required ? [{ required: true, message: `Please enter ${label.toLowerCase()}` }] : [];
  const fieldRules = rules || defaultRules;

  const renderField = () => {
    switch (type) {
      case 'text':
        return (
          <Input
            placeholder={placeholder || `Enter ${label.toLowerCase()}`}
            size="large"
          />
        );

      case 'textarea':
        return (
          <TextArea
            placeholder={placeholder || `Enter ${label.toLowerCase()}`}
            rows={4}
            size="large"
          />
        );

      case 'richtext':
        return (
          <div className="rich-text-editor">
            <ReactQuill
              theme="snow"
              modules={quillModules}
              formats={quillFormats}
              placeholder={placeholder || `Enter ${label.toLowerCase()}`}
              style={{ minHeight: '200px' }}
            />
          </div>
        );

      case 'image':
        return (
          <Upload
            listType="picture-card"
            maxCount={1}
            beforeUpload={() => false} // Prevent automatic upload
            accept="image/*"
          >
            <div>
              <UploadOutlined />
              <div style={{ marginTop: 8 }}>Upload Image</div>
            </div>
          </Upload>
        );

      case 'select':
        return (
          <Select
            placeholder={placeholder || `Select ${label.toLowerCase()}`}
            size="large"
            allowClear
          >
            {options?.map((option) => (
              <Option key={option.value} value={option.value}>
                {option.label}
              </Option>
            ))}
          </Select>
        );

      default:
        return (
          <Input
            placeholder={placeholder || `Enter ${label.toLowerCase()}`}
            size="large"
          />
        );
    }
  };

  return (
    <Form.Item
      name={name}
      label={label}
      rules={fieldRules}
      className="mb-6"
    >
      {renderField()}
    </Form.Item>
  );
};

export default FieldRenderer;