"use client";
import React, { useState } from "react";
import { Upload, Button, Progress, message, Space, Image, Popconfirm } from "antd";
import {
  UploadOutlined,
  DeleteOutlined,
  EyeOutlined,
  LoadingOutlined,
  FileImageOutlined,
} from "@ant-design/icons";
import Utils from "@/lib/utils";
import { UPLOAD_FILE } from "@/lib/api/api.constanst";
import type { TUploadOptions } from "@/lib/utils";

export interface FileUploadComponentProps {
  value?: string;
  onChange?: (url: string) => void;
  onRemove?: () => void;
  uploadOptions?: TUploadOptions;
  showPreview?: boolean;
  previewSize?: { width: number; height: number };
  buttonText?: string;
  buttonIcon?: React.ReactNode;
  className?: string;
  disabled?: boolean;
  showProgress?: boolean;
  accept?: string;
  maxSize?: number; // in MB
  allowedTypes?: string[];
  placeholder?: string;
}

export const FileUploadComponent: React.FC<FileUploadComponentProps> = ({
  value,
  onChange,
  onRemove,
  uploadOptions,
  showPreview = true,
  previewSize = { width: 200, height: 120 },
  buttonText = "Upload Image",
  buttonIcon = <UploadOutlined />,
  className,
  disabled = false,
  showProgress = true,
  accept = "image/*",
  maxSize = 5,
  allowedTypes,
  placeholder,
}) => {
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);

  const handleUpload = async (file: File): Promise<void> => {
    try {
      setUploading(true);
      setProgress(0);

      const options: TUploadOptions = {
        endpoint: UPLOAD_FILE,
        maxSizeInMB: maxSize,
        allowedTypes: allowedTypes || Utils.FileUploadConfig.allowedTypes,
        onProgress: showProgress
          ? (percent) => setProgress(percent)
          : undefined,
        ...uploadOptions,
      };

      const filePath = await Utils.uploadFile(file, options);

      onChange?.(filePath);
      message.success(`${file.name} uploaded successfully!`);
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : "Upload failed";
      message.error(errorMessage);
    } finally {
      setUploading(false);
      setProgress(0);
    }
  };

  const handleRemove = (): void => {
    onRemove?.();
    onChange?.("");
    message.success("Image removed");
  };

  const uploadProps = {
    beforeUpload: (file: File) => {
      handleUpload(file);
      return false; // Prevent default upload
    },
    showUploadList: false,
    accept,
    disabled: disabled || uploading,
  };

  return (
    <div className={className}>
      <div className='flex items-center gap-4'>
        <Upload {...uploadProps}>
          <Button
            icon={uploading ? <LoadingOutlined /> : buttonIcon}
            loading={uploading}
            disabled={disabled || uploading}
          >
            {uploading ? "Uploading..." : buttonText}
          </Button>
        </Upload>

        {value && (
          <Space>
           
            <Button
              icon={<EyeOutlined />}
              onClick={() => window.open(Utils.getMediaUrl(value), "_blank")}
              size='small'
              type='text'
            >
              Preview
            </Button>
            <Popconfirm
              title="Remove file"
              description="Are you sure you want to remove this file?"
              onConfirm={handleRemove}
              okText="Yes"
              cancelText="No"
            >
              <Button
              icon={<DeleteOutlined />}
              size='small'
              danger
              type='text'
              disabled={disabled}
              >
              Remove
              </Button>
            </Popconfirm>
          </Space>
        )}
      </div>

      {showProgress && uploading && (
        <div className='mt-2'>
          <Progress
            percent={progress}
            size='small'
            status={progress === 100 ? "success" : "active"}
          />
        </div>
      )}

      {showPreview && value && (
        <div className='mt-3'>
          <Image
            src={Utils.getMediaUrl(value)}
            alt='Uploaded preview'
            width={previewSize.width}
            height={previewSize.height}
            className='object-contain'
            style={{
              maxWidth: previewSize.width,
              maxHeight: previewSize.height,
            }}
            fallback='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAMIAAADDCAYAAADQvc6UAAABRWlDQ1BJQ0MgUHJvZmlsZQAAKJFjYGASSSwoyGFhYGDIzSspCnJ3UoiIjFJgf8LAwSDCIMogwMCcmFxc4BgQ4ANUwgCjUcG3awyMIPqyLsis7PPOq3QdDFcvjV3jOD1boQVTPQrgSkktTgbSf4A4LbmgqISBgTEFyFYuLykAsTuAbJEioKOA7DkgdjqEvQHEToKwj4DVhAQ5A9k3gGyB5IxEoBmML4BsnSQk8XQkNtReEOBxcfXxUQg1Mjc0dyHgXNJBSWpFCYh2zi+oLMpMzyhRcASGUqqCZ16yno6CkYGRAQMDKMwhqj/fAIcloxgHQqxAjIHBEugw5sUIsSQpBobtQPdLciLEVJYzMPBHMDBsayhILEqEO4DxG0txmrERhM29nYGBddr//5/DGRjYNRkY/l7////39v///y4Dmn+LgeHANwDrkl1AuO+pmgAAADhlWElmTU0AKgAAAAgAAYdpAAQAAAABAAAAGgAAAAAAAqACAAQAAAABAAAAwqADAAQAAAABAAAAwwAAAAD9b/HnAAAHlklEQVR4Ae3dP3Ik1RnG4W+FgYxN'
          />
        </div>
      )}

      {!value && placeholder && (
        <div className='mt-2 p-4 border-2 border-dashed border-gray-300 rounded text-center text-gray-500'>
          <FileImageOutlined className='text-2xl mb-2' />
          <p className='text-sm'>{placeholder}</p>
        </div>
      )}
    </div>
  );
};

export default FileUploadComponent;
