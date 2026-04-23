/**
 * Index.ts
 * This Component is used to write common function to used them throughout the project..
 */

import { TFilterModel } from "@/types";
import AuthUtil from "./auth";

declare const document: any;
declare const Element: any;

// File upload related interfaces
export interface FileValidationResult {
  isValid: boolean;
  error?: string;
}

export interface UploadResponse {
  dataResponse: {
    returnCode: number;
    description: string;
  };
  data?: {
    path?: string;
    url?: string;
    filePath?: string;
    fileName?: string;
    documentPath?: string;
    docPath?: string;
    size?: number;
  };
  message?: string;
  error?: string;
}

export interface TUploadOptions {
  endpoint?: string;
  maxSizeInMB?: number;
  allowedTypes?: string[];
  allowedExtensions?: string[];
  onProgress?: (percent: number) => void;
  headers?: Record<string, string>;
  fieldName?: string;
  existingPath?: string;
}

export default class Utils {
  // function to reterive the param value from url and return the updated object
  static updateParamsFromUrl(
    url: string,
    defaultParams: TFilterModel
  ): TFilterModel {
    const newUrl = new URL(url);
    const queryParams = newUrl.searchParams;

    const updatedParams = { ...defaultParams };

    queryParams.forEach((value, key) => {
      if (key in updatedParams) {
        if (key === "pageSize" || key === "currentPage") {
          (updatedParams as any)[key] = Number(value);
        } else {
          (updatedParams as any)[key] = value;
        }
      }
    });

    return updatedParams;
  }

  static onResetFilter(url: string): boolean {
    let isReset = false;
    if (url.includes("?")) {
      const newUrl = url.split("?")[0];
      window.history.pushState({}, "", newUrl.toString());
      isReset = true;
    }
    return isReset;
  }

  static mapDropdownOptions(
    inputData: any,
    valueParam = "id",
    labelParam = "name"
  ) {
    return inputData?.map((item: { [x: string]: any }) => ({
      value: item[valueParam], // Mapping to the value parameter (default: id)
      label: item[labelParam], // Mapping to the label parameter (default: name)
      data: item, // Original item data
    }));
  }

  static flattenTagMasterList = (inputArray: any[]) => {
    let resultArray: any[] = [];
    let tagLabelNameSet = new Set();

    const flatten = (tag: any, parentGroupName: string | null = null) => {
      // Determine the effective groupName for the tag, using parentGroupName if present
      const effectiveGroupName = tag.groupName || parentGroupName;

      // Check if isTag is true or false
      if (tag?.isTag || !tag?.isTag) {
        // If isTag is true, check for combination of tagLabel and labelName duplicacy
        if (
          tag?.isTag &&
          !tagLabelNameSet.has(
            `${effectiveGroupName}-${tag?.tagLabel}-${tag?.labelName}-${tag?.tagFooter}`
          )
        ) {
          // Add the combination of tagLabel and labelName to the set
          tagLabelNameSet.add(
            `${effectiveGroupName}-${tag.tagLabel}-${tag.labelName}-${tag?.tagFooter}`
          );

          // Push the current tag to the result array
          resultArray.push({ ...tag, groupName: effectiveGroupName });
        } else if (!tag.isTag) {
          // If isTag is false, push the tag directly
          resultArray.push({ ...tag, groupName: effectiveGroupName });
        }

        // If the tag has a tagMasterList, recursively flatten it
        if (tag.tagMasterList && Array.isArray(tag.tagMasterList)) {
          tag.tagMasterList.forEach((nestedTag: any) => {
            flatten(
              { ...nestedTag, isLabel: true, labelName: tag.tagLabel },
              effectiveGroupName
            );
          });
        }
      }
    };

    // Iterate over each tag in the input array and flatten it
    inputArray.forEach(flatten as any);

    return resultArray;
  };

  /**
   * Converts an enum to an array of options with label and value.
   * @param enumObj The enum object to convert.
   * @returns An array of options with label and value.
   */
  static getEnumOptions(enumObj: any): { label: string; value: any }[] {
    return Object.keys(enumObj)
      .filter((key) => !isNaN(Number(enumObj[key as keyof typeof enumObj]))) // Filter numeric keys
      .map((key) => ({
        label: key
          .toLowerCase()
          .replace(/_/g, " ") // Replace underscores with spaces
          .replace(/\b\w/g, (char) => char.toUpperCase()), // Capitalize each word
        value: enumObj[key as keyof typeof enumObj], // Get the value
      }));
  }

  /**
   * Generates a random password that is at least 8 characters long and includes
   * at least one uppercase letter, one lowercase letter, one number, and one special character.
   */
  static generatePassword(length: number = 8): string {
    const uppercaseChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const lowercaseChars = "abcdefghijklmnopqrstuvwxyz";
    const numbers = "0123456789";
    const specialChars = "!@#$%^&*()_+[]{}|;:,.<>?";

    if (length < 8) length = 8;

    // Ensure at least one character from each category
    const getRandomChar = (chars: string): string =>
      chars.charAt(Math.floor(Math.random() * chars.length));

    const requiredChars = [
      getRandomChar(uppercaseChars),
      getRandomChar(lowercaseChars),
      getRandomChar(numbers),
      getRandomChar(specialChars),
    ];

    // Fill the rest of the password with random characters from all categories
    const allChars = uppercaseChars + lowercaseChars + numbers + specialChars;
    const remainingLength = length - requiredChars.length;
    for (let i = 0; i < remainingLength; i++) {
      requiredChars.push(getRandomChar(allChars));
    }

    // Shuffle the password to ensure randomness
    for (let i = requiredChars.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [requiredChars[i], requiredChars[j]] = [
        requiredChars[j],
        requiredChars[i],
      ];
    }

    return requiredChars.join("");
  }

  //   // fullscreen mode
  static upFullScreen() {
    // ## The below if statement seems to work better ## if ((document.fullScreenElement && document.fullScreenElement !== null) || (document.msfullscreenElement && document.msfullscreenElement !== null) || (!document.mozFullScreen && !document.webkitIsFullScreen)) {
    if (
      (document.fullScreenElement !== undefined &&
        document.fullScreenElement === null) ||
      (document.msFullscreenElement !== undefined &&
        document.msFullscreenElement === null) ||
      (document.mozFullScreen !== undefined && !document.mozFullScreen) ||
      (document.webkitIsFullScreen !== undefined &&
        !document.webkitIsFullScreen)
    ) {
      if (document.documentElement.requestFullScreen) {
        document.documentElement.requestFullScreen();
      } else if (document.documentElement.mozRequestFullScreen) {
        document.documentElement.mozRequestFullScreen();
      } else if (document.documentElement.webkitRequestFullScreen) {
        document.documentElement.webkitRequestFullScreen(
          Element.ALLOW_KEYBOARD_INPUT
        );
      } else if (document.documentElement.msRequestFullscreen) {
        document.documentElement.msRequestFullscreen();
      }
    }
  }

  //   // close fullscreen mode
  static downFullScreen() {
    if (document.cancelFullScreen) {
      document.cancelFullScreen();
    } else if (document.mozCancelFullScreen) {
      document.mozCancelFullScreen();
    } else if (document.webkitCancelFullScreen) {
      document.webkitCancelFullScreen();
    } else if (document.msExitFullscreen) {
      document.msExitFullscreen();
    }
  }

  /**
   * is null or undefined
   * @param value
   * @returns
   */
  static isNullOrUndefined = (value: any) => [null, undefined].includes(value);

  static deepClone = (value: any = {}) => JSON.parse(JSON.stringify(value));

  static getBase64FromByteString = (bytesInString: string = "") => {
    return `data:image/png;base64,${bytesInString}`;
  };

  static getFloatValue = (value: any) =>
    typeof value == "number"
      ? value
      : isNaN(parseFloat(value))
      ? 0
      : parseFloat(value);

  static toUpper = (value: any) =>
    value && typeof value == "string" ? value.toUpperCase() : "";

  static scrollToTop = (top: number = document.documentElement.scrollHeight) =>
    window.scroll({
      top: document.documentElement.scrollHeight,
      behavior: "smooth",
    });

  // static toggleScreen = () => {
  //   ScreenUtil.isFullScreen() ? Utils.downFullScreen() : Utils.upFullScreen();
  // };

  static splittedBase64String = (value: string) => {
    if (!value) {
      return {
        error: "Please provide image base 64 string",
      };
    }
    return /,(.+)/.exec(value)?.[1];
  };

  static preventDefault = (event: any = {}) => {
    event?.preventDefault();
    event?.stopPropagation();
    return false;
  };

  static redirectUrl = (path: string) => {
    window.location.href = path;
  };

  static isFalsy = (value: any) =>
    [undefined, null, "", 0, false].includes(value);

  static sleep = (milliseconds: number) => {
    return new Promise((resolve) => setTimeout(resolve, milliseconds));
  };

  static generateIntRandomBetweenMinMax = (
    min: number = 0,
    max: number = 100
  ) => Math.floor(Math.random() * (max - min + 1) + min);

  /**
   * Query string
   * @param q params
   * @returns
   */
  static getQueryString = (q: any = {}) => {
    const qParams = Object.keys(q).filter(
      (param) => ![null, undefined].includes(q[param])
    );
    return qParams.length
      ? "?" +
          qParams
            .map(
              (param) =>
                `${encodeURIComponent(param)}=${encodeURIComponent(q[param])}`
            )
            .join("&")
      : "";
  };
  static SUCCESS: any;

  static prepareTree(
    data: Array<any> = [],
    parentId = "parentId",
    childrenId = "children"
  ): Array<any> | Object {
    let root: any;
    const idMapping = data.reduce((acc, el, i) => {
      acc[el.id] = i;
      return acc;
    }, {});

    // Deep copy the input data to avoid modifying the original data
    const dataCopy = JSON.parse(JSON.stringify(data));

    dataCopy.forEach((el: any) => {
      if (!el[parentId]) {
        root = el;
        return;
      }
      // Use our mapping to locate the parent element in our copied data array
      const parentEl = dataCopy[idMapping[el[parentId]]];
      // Add our current el to its parent's `children` array
      parentEl[childrenId] = [...(parentEl[childrenId] || []), el];
    });
    return root;
  }

  static mapAdditionalOption(
    options: { value: number; label: string }[],
    selectedOption?: { value: number; label: string }
  ) {
    if (selectedOption) {
      const foundOption = options.find(
        (option) => option?.value === selectedOption?.value
      );
      return foundOption ? options : options.unshift(selectedOption);
    }
  }

  static getUniqueFilters(data: any[], key: string) {
    const uniqueValues = Array.from(new Set(data?.map((item) => item?.[key])));
    return uniqueValues.map((value) => ({ text: value, value }));
  }

  static getUniqueEnumFilters(enumObj: any) {
    return Object.keys(enumObj)
      .filter((key) => isNaN(Number(key))) // Filter out numeric keys if it's a numeric enum
      .map((key) => ({
        text: key
          .replace(/_/g, " ") // Replace underscores with spaces
          .toLowerCase()
          .replace(/\b\w/g, (char) => char.toUpperCase()), // Capitalize first letter of all words
        value: enumObj[key as keyof typeof enumObj],
      }));
  }

  /**
   * File upload configuration
   */
  static FileUploadConfig = {
    maxSizeInMB: 5,
    allowedTypes: [
      "image/jpeg",
      "image/png",
      "image/gif",
      "image/webp",
      "image/svg+xml",
    ],
    allowedExtensions: [".jpg", ".jpeg", ".png", ".gif", ".webp", ".svg"],
  };

  /**
   * Validates a file against specified criteria
   * @param file - The file to validate
   * @param options - Validation options
   * @returns Validation result
   */
  static validateFile(
    file: File,
    options?: Partial<TUploadOptions>
  ): FileValidationResult {
    const config = {
      maxSizeInMB: options?.maxSizeInMB || Utils.FileUploadConfig.maxSizeInMB,
      allowedTypes:
        options?.allowedTypes || Utils.FileUploadConfig.allowedTypes,
      allowedExtensions:
        options?.allowedExtensions || Utils.FileUploadConfig.allowedExtensions,
    };

    // Check file size
    const fileSizeInMB = file.size / (1024 * 1024);
    if (fileSizeInMB > config.maxSizeInMB) {
      return {
        isValid: false,
        error: `File size must be less than ${
          config.maxSizeInMB
        }MB. Current size: ${fileSizeInMB.toFixed(2)}MB`,
      };
    }

    // Check file type
    if (!config.allowedTypes.includes(file.type)) {
      return {
        isValid: false,
        error: `File type not allowed. Allowed types: ${config.allowedTypes.join(
          ", "
        )}`,
      };
    }

    // Check file extension
    const fileExtension = "." + file.name.split(".").pop()?.toLowerCase();
    if (!config.allowedExtensions.includes(fileExtension)) {
      return {
        isValid: false,
        error: `File extension not allowed. Allowed extensions: ${config.allowedExtensions.join(
          ", "
        )}`,
      };
    }

    return { isValid: true };
  }

  /**
   * Uploads a file with comprehensive error handling and progress tracking
   * @param file - The file to upload
   * @param options - Upload configuration options
   * @returns Promise<string> - The file path/URL returned from the backend
   */
  static async uploadFile(
    file: File,
    options?: TUploadOptions
  ): Promise<string> {
    // Validate file first
    const validation = Utils.validateFile(file, options);
    if (!validation.isValid) {
      throw new Error(validation.error);
    }

    const config = {
      endpoint: `${process.env.NEXT_PUBLIC_API_BASEURL}${
        options?.endpoint || "/uploadDocs"
      }`,
      fieldName: options?.fieldName || "file",
      headers: options?.headers || {
        ...(AuthUtil.getToken() && { Authorization: `${AuthUtil.getToken()}` }),
      },
    };

    try {
      const formData = new FormData();
      formData.append(config.fieldName, file);

      if (options?.existingPath) {
        formData.append("existingPath", options.existingPath);
      }

      // Create XMLHttpRequest for progress tracking if onProgress callback is provided
      if (options?.onProgress) {
        return new Promise((resolve, reject) => {
          const xhr = new XMLHttpRequest();

          xhr.upload.addEventListener("progress", (event) => {
            if (event.lengthComputable && options.onProgress) {
              const percent = Math.round((event.loaded / event.total) * 100);
              options.onProgress(percent);
            }
          });

          xhr.addEventListener("load", () => {
            if (xhr.status >= 200 && xhr.status < 300) {
              try {
                const result: UploadResponse = JSON.parse(xhr.responseText);
                const filePath = Utils.extractFilePathFromResponse(result);
                resolve(filePath);
              } catch (error) {
                reject(new Error("Invalid JSON response from server"));
              }
            } else if (xhr.status === 401 || xhr.status === 403) {
              // Handle unauthorized/forbidden responses
              AuthUtil.logout();
              reject(
                new Error(`Upload failed: ${xhr.statusText} (${xhr.status})`)
              );
            } else {
              reject(
                new Error(`Upload failed: ${xhr.statusText} (${xhr.status})`)
              );
            }
          });

          xhr.addEventListener("error", () => {
            reject(new Error("Network error occurred during upload"));
          });

          xhr.addEventListener("timeout", () => {
            reject(new Error("Upload timeout"));
          });

          xhr.open("POST", config.endpoint);

          // Add custom headers
          Object.entries(config.headers).forEach(([key, value]) => {
            xhr.setRequestHeader(key, value);
          });

          xhr.timeout = 30000; // 30 seconds timeout
          xhr.send(formData);
        });
      } else {
        // Use fetch for simpler uploads without progress tracking
        const response = await fetch(config.endpoint, {
          method: "POST",
          body: formData,
          headers: config.headers,
        });

        if (!response.ok) {
          if (response.status === 401 || response.status === 403) {
            // Handle unauthorized/forbidden responses
            AuthUtil.logout();
          }

          const errorText = await response.text().catch(() => "Unknown error");
          throw new Error(
            `Upload failed: ${response.statusText} (${response.status}). ${errorText}`
          );
        }

        const result: UploadResponse = await response.json();
        return Utils.extractFilePathFromResponse(result);
      }
    } catch (error) {
      console.log(error);
      if (error instanceof Error) {
        throw new Error(`File upload failed: ${error.message}`);
      }
      throw new Error("File upload failed: Unknown error occurred");
    }
  }

  /**
   * Extracts file path from various response formats
   * @param result - The response from upload API
   * @returns The extracted file path
   */
  private static extractFilePathFromResponse(result: UploadResponse): string {
    // Handle different response structures
    if (result.data?.path) return result.data.path;
    if (result.data?.url) return result.data.url;
    if (result.data?.filePath) return result.data.filePath;
    if (result.data?.docPath) return result.data?.docPath;
    if (result.data?.documentPath) return result.data?.documentPath;

    // Fallback to direct properties (backward compatibility)
    if ((result as any).path) return (result as any).path;
    if ((result as any).url) return (result as any).url;
    if ((result as any).filePath) return (result as any).filePath;

    throw new Error("Invalid response format: no file path found in response");
  }

  /**
   * Uploads multiple files concurrently
   * @param files - Array of files to upload
   * @param options - Upload configuration options
   * @param maxConcurrency - Maximum number of concurrent uploads (default: 3)
   * @returns Promise<string[]> - Array of file paths
   */
  static async uploadMultipleFiles(
    files: File[],
    options?: TUploadOptions,
    maxConcurrency: number = 3
  ): Promise<string[]> {
    if (files.length === 0) {
      return [];
    }

    const results: string[] = [];
    const errors: Error[] = [];

    // Process files in batches to control concurrency
    for (let i = 0; i < files.length; i += maxConcurrency) {
      const batch = files.slice(i, i + maxConcurrency);
      const batchPromises = batch.map((file) =>
        Utils.uploadFile(file, options).catch((error) => {
          errors.push(error);
          return null;
        })
      );

      const batchResults = await Promise.all(batchPromises);
      results.push(
        ...batchResults.filter((result): result is string => result !== null)
      );
    }

    if (errors.length > 0) {
      const errorMessage = `${errors.length} file(s) failed to upload: ${errors
        .map((e) => e.message)
        .join(", ")}`;
      throw new Error(errorMessage);
    }

    return results;
  }

  /**
   * Generates a preview URL for uploaded file (if it's an image)
   * @param file - The file to preview
   * @returns Promise<string> - Data URL for preview
   */
  static generateFilePreview(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
      if (!file.type.startsWith("image/")) {
        reject(
          new Error("Preview generation is only supported for image files")
        );
        return;
      }

      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          resolve(event.target.result as string);
        } else {
          reject(new Error("Failed to generate preview"));
        }
      };
      reader.onerror = () => reject(new Error("Failed to read file"));
      reader.readAsDataURL(file);
    });
  }

  /**
   * Formats file size in human readable format
   * @param bytes - File size in bytes
   * @returns Formatted file size string
   */
  static formatFileSize(bytes: number): string {
    if (bytes === 0) return "0 Bytes";

    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));

    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  }

  /**
   * Gets the full media URL by combining the base media URL with the document path
   * @param documentPath - The document path returned from the API
   * @returns The full media URL
   */
  static getMediaUrl(documentPath: string): string {
    if (!documentPath) return "";

    // If it's already a full URL, return as is
    if (
      documentPath.startsWith("http://") ||
      documentPath.startsWith("https://")
    ) {
      return documentPath;
    }

    const baseMediaUrl =
      process.env.NEXT_PUBLIC_API_MEDIAURL ||
      process.env.NEXT_PUBLIC_API_BASEURL ||
      "";

    // Ensure no double slashes
    const cleanBasePath = baseMediaUrl.endsWith("/")
      ? baseMediaUrl.slice(0, -1)
      : baseMediaUrl;
    const cleanDocPath = documentPath.startsWith("/")
      ? documentPath
      : `/${documentPath}`;

    return `${cleanBasePath}${cleanDocPath}`;
  }
}
