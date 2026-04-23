"use client";
import { useState, useCallback } from "react";
import { message } from "antd";
import Utils from "@/lib/utils";
import { UPLOAD_FILE } from "@/lib/api/api.constanst";
import type { UploadOptions } from "@/lib/utils";

export interface UseFileUploadOptions {
  endpoint?: string;
  maxSizeInMB?: number;
  allowedTypes?: string[];
  allowedExtensions?: string[];
  headers?: Record<string, string>;
  fieldName?: string;
  onSuccess?: (url: string, file: File) => void;
  onError?: (error: Error, file: File) => void;
  onProgress?: (percent: number, file: File) => void;
  showMessages?: boolean;
}

export interface UseFileUploadReturn {
  uploading: boolean;
  progress: number;
  uploadFile: (file: File) => Promise<string>;
  uploadMultipleFiles: (files: File[]) => Promise<string[]>;
  validateFile: (file: File) => { isValid: boolean; error?: string };
  formatFileSize: (bytes: number) => string;
  generatePreview: (file: File) => Promise<string>;
}

export const useFileUpload = (
  options?: UseFileUploadOptions
): UseFileUploadReturn => {
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);

  const uploadFile = useCallback(
    async (file: File): Promise<string> => {
      try {
        setUploading(true);
        setProgress(0);

        const uploadOptions: UploadOptions = {
          endpoint: UPLOAD_FILE,
          onProgress: options?.onProgress
            ? (percent) => {
                setProgress(percent);
                options.onProgress!(percent, file);
              }
            : (percent) => setProgress(percent),
          maxSizeInMB: options?.maxSizeInMB,
          allowedTypes: options?.allowedTypes,
          allowedExtensions: options?.allowedExtensions,
          headers: options?.headers,
          fieldName: options?.fieldName,
        };

        const result = await Utils.uploadFile(file, uploadOptions);

        if (options?.showMessages !== false) {
          message.success(`${file.name} uploaded successfully!`);
        }

        options?.onSuccess?.(result, file);
        return result;
      } catch (error) {
        const uploadError =
          error instanceof Error ? error : new Error("Upload failed");

        if (options?.showMessages !== false) {
          message.error(uploadError.message);
        }

        options?.onError?.(uploadError, file);
        throw uploadError;
      } finally {
        setUploading(false);
        setProgress(0);
      }
    },
    [options]
  );

  const uploadMultipleFiles = useCallback(
    async (files: File[]): Promise<string[]> => {
      try {
        setUploading(true);

        const uploadOptions: UploadOptions = {
          endpoint: UPLOAD_FILE,
          maxSizeInMB: options?.maxSizeInMB,
          allowedTypes: options?.allowedTypes,
          allowedExtensions: options?.allowedExtensions,
          headers: options?.headers,
          fieldName: options?.fieldName,
        };

        const results = await Utils.uploadMultipleFiles(files, uploadOptions);

        if (options?.showMessages !== false) {
          message.success(`${results.length} file(s) uploaded successfully!`);
        }

        return results;
      } catch (error) {
        const uploadError =
          error instanceof Error ? error : new Error("Multiple upload failed");

        if (options?.showMessages !== false) {
          message.error(uploadError.message);
        }

        throw uploadError;
      } finally {
        setUploading(false);
        setProgress(0);
      }
    },
    [options]
  );

  const validateFile = useCallback(
    (file: File) => {
      const validateOptions = options
        ? {
            maxSizeInMB: options.maxSizeInMB,
            allowedTypes: options.allowedTypes,
            allowedExtensions: options.allowedExtensions,
          }
        : undefined;
      return Utils.validateFile(file, validateOptions);
    },
    [options]
  );

  const formatFileSize = useCallback((bytes: number) => {
    return Utils.formatFileSize(bytes);
  }, []);

  const generatePreview = useCallback(async (file: File) => {
    return Utils.generateFilePreview(file);
  }, []);

  return {
    uploading,
    progress,
    uploadFile,
    uploadMultipleFiles,
    validateFile,
    formatFileSize,
    generatePreview,
  };
};

export default useFileUpload;
