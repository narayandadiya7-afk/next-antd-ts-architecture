"use client";
import React, { useState } from "react";
import { Form, Card, Space, Button, message } from "antd";
import FileUploadComponent from "./cms/file-upload/FileUploadComponent";
import useFileUpload from "@/hooks/useFileUpload";

interface FormData {
  profileImage?: string;
  coverImage?: string;
  documents?: string[];
}

export default function FileUploadExample() {
  const [form] = Form.useForm<FormData>();
  const [multipleFiles, setMultipleFiles] = useState<string[]>([]);

  // Using the hook for advanced file upload with custom options
  const fileUpload = useFileUpload({
    maxSizeInMB: 10,
    allowedTypes: ["image/jpeg", "image/png", "application/pdf"],
    onSuccess: (url, file) => {
      console.log("File uploaded successfully:", { url, fileName: file.name });
    },
    onError: (error, file) => {
      console.error("Upload failed:", {
        error: error.message,
        fileName: file.name,
      });
    },
    onProgress: (percent, file) => {
      console.log(`${file.name}: ${percent}% uploaded`);
    },
  });

  const handleMultipleUpload = async (files: FileList) => {
    try {
      const fileArray = Array.from(files);
      const urls = await fileUpload.uploadMultipleFiles(fileArray);
      setMultipleFiles((prev) => [...prev, ...urls]);
      message.success(`${urls.length} files uploaded successfully!`);
    } catch (error) {
      message.error("Some files failed to upload");
    }
  };

  const onFinish = (values: FormData) => {
    console.log("Form submitted with:", values);
    message.success("Form submitted successfully!");
  };

  return (
    <div className='p-6 max-w-4xl mx-auto'>
      <h1 className='text-2xl font-bold mb-6'>File Upload Examples</h1>

      <Form
        form={form}
        onFinish={onFinish}
        layout='vertical'
      >
        {/* Example 1: Basic Image Upload */}
        <Card
          title='Basic Image Upload'
          className='mb-6'
        >
          <Form.Item
            name='profileImage'
            label='Profile Image'
            rules={[
              { required: true, message: "Please upload a profile image" },
            ]}
          >
            <FileUploadComponent
              placeholder='Upload your profile image'
              buttonText='Select Profile Image'
              maxSize={5}
              previewSize={{ width: 150, height: 150 }}
            />
          </Form.Item>
        </Card>

        {/* Example 2: Cover Image with Custom Settings */}
        <Card
          title='Cover Image Upload'
          className='mb-6'
        >
          <Form.Item
            name='coverImage'
            label='Cover Image'
          >
            <FileUploadComponent
              placeholder='Upload a cover image (JPG, PNG, WebP)'
              buttonText='Upload Cover'
              maxSize={10}
              previewSize={{ width: 400, height: 200 }}
              allowedTypes={["image/jpeg", "image/png", "image/webp"]}
              uploadOptions={{
                headers: { "X-Custom-Header": "cover-upload" },
              }}
            />
          </Form.Item>
        </Card>

        {/* Example 3: Using Hook Directly */}
        <Card
          title='Direct Hook Usage'
          className='mb-6'
        >
          <div>
            <p className='mb-4'>Upload progress: {fileUpload.progress}%</p>
            <input
              type='file'
              multiple
              onChange={(e) =>
                e.target.files && handleMultipleUpload(e.target.files)
              }
              disabled={fileUpload.uploading}
              className='mb-4'
            />
            {fileUpload.uploading && <p>Uploading...</p>}

            {multipleFiles.length > 0 && (
              <div>
                <h4>Uploaded Files:</h4>
                <ul>
                  {multipleFiles.map((url, index) => (
                    <li key={index}>
                      <a
                        href={url}
                        target='_blank'
                        rel='noopener noreferrer'
                      >
                        {url.split("/").pop()}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </Card>

        {/* Example 4: File Validation Demo */}
        <Card
          title='File Validation Demo'
          className='mb-6'
        >
          <div>
            <input
              type='file'
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) {
                  const validation = fileUpload.validateFile(file);
                  if (validation.isValid) {
                    message.success(`File "${file.name}" is valid!`);
                  } else {
                    message.error(validation.error);
                  }
                }
              }}
              className='mb-4'
            />
            <p className='text-sm text-gray-600'>
              Try uploading different file types and sizes to see validation in
              action.
            </p>
          </div>
        </Card>

        <div className='flex justify-end'>
          <Space>
            <Button onClick={() => form.resetFields()}>Reset</Button>
            <Button
              type='primary'
              htmlType='submit'
            >
              Submit Form
            </Button>
          </Space>
        </div>
      </Form>
    </div>
  );
}
