import { useEffect, useState } from "react";
import {
  Button,
  Form,
  Input,
  Row,
  Col,
  Select,
  DatePicker,
  message,
} from "antd";
import dayjs from "dayjs";
import useFetch from "@/hooks/useFetch";
import { eResultCode } from "@/lib/services/enum";
import { ADD_EDIT_PAGE, GET_SPECIFIC_PAGE } from "@/lib/api/api.constanst";


type TPageFormProps = {
  id?: number;
  onCloseDrawer: () => void;
  onRefreshList: () => void;
};

export default function PageForm(props: TPageFormProps) {
  const [form] = Form.useForm();
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const { post } = useFetch();

  useEffect(() => {
    if ((props.id ?? 0) > 0) {
      fetchSpecificData();
    }
  }, [props.id]);

  const defaultValues = {
    id: 0,
    title: "",
    slug: "",
  };

  const onFinish = async (values: any) => {
    try {
      const payload = {
        data: {
          ...values,
          id: props.id || 0,
        },
      };

      setIsLoading(true);
      const response = await post(ADD_EDIT_PAGE, payload);

      if (response.dataResponse.returnCode === eResultCode.SUCCESS) {
        message.success(response.dataResponse.description);
        props.onRefreshList();
        props.onCloseDrawer();
      } else {
        message.error(response.dataResponse.description);
      }
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchSpecificData = async () => {
    try {
      const payload = { data: { id: props.id } };
      setIsLoading(true);
      const response = await post(GET_SPECIFIC_PAGE, payload);

      if (response.dataResponse.returnCode === eResultCode.SUCCESS) {
        const parsedData = Object.fromEntries(
          Object.entries(response.data).map(([key, value]) => [
            key,
            typeof value === "string" &&
            /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/.test(value)
              ? dayjs(value)
              : value,
          ])
        );
        form.setFieldsValue(parsedData);
      } else {
        message.error(response.dataResponse.description);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  const generateSlug = (title: string) => {
    return title
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, "") // Remove special characters
      .replace(/\s+/g, "-") // Replace spaces with hyphens
      .replace(/-+/g, "-"); // Replace multiple hyphens with single hyphen
  };

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const title = e.target.value;
    const slug = generateSlug(title);
    form.setFieldsValue({ slug });
  };

  return (
    <Form
      form={form}
      name='pageForm'
      onFinish={onFinish}
      initialValues={defaultValues}
      layout='vertical'
      className='space-y-4'
    >
      <Row gutter={[24, 16]}>
        <Col span={24}>
          <Form.Item
            label={
              <span className='text-sm font-semibold text-gray-700'>
                Page Title
              </span>
            }
            name='title'
            rules={[
              { required: true, message: "Please enter the page title" },
              { min: 3, message: "Title must be at least 3 characters long" },
              { max: 100, message: "Title cannot exceed 100 characters" },
            ]}
            className='mb-4'
          >
            <Input
              placeholder='Enter page title (e.g., About Us, Contact, Services)'
              size='large'
              className='rounded-lg'
              onChange={handleTitleChange}
              style={{
                borderColor: "#d1d5db",
                boxShadow: "none",
              }}
              onFocus={(e) => (e.target.style.borderColor = "#3b82f6")}
              onBlur={(e) => (e.target.style.borderColor = "#d1d5db")}
            />
          </Form.Item>
        </Col>
      </Row>

      <Row gutter={[24, 16]}>
        <Col span={24}>
          <Form.Item
            label={
              <span className='text-sm font-semibold text-gray-700'>
                URL Slug
              </span>
            }
            name='slug'
            rules={[
              { required: true, message: "Please enter the URL slug" },
              {
                pattern: /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
                message:
                  "Slug must contain only lowercase letters, numbers, and hyphens",
              },
              { min: 2, message: "Slug must be at least 2 characters long" },
              { max: 50, message: "Slug cannot exceed 50 characters" },
            ]}
            className='mb-6'
            extra={
              <span className='text-xs text-gray-500 mt-1 block'>
                This will be the URL path for your page (e.g., about-us,
                contact, services)
              </span>
            }
          >
            <Input
              placeholder='page-url-slug'
              size='large'
              className='rounded-lg'
              addonBefore={
                <span className='text-gray-600 bg-gray-50 px-2'>/</span>
              }
              style={{
                borderColor: "#d1d5db",
                boxShadow: "none",
              }}
              onFocus={(e) => (e.target.style.borderColor = "#3b82f6")}
              onBlur={(e) => (e.target.style.borderColor = "#d1d5db")}
            />
          </Form.Item>
        </Col>
      </Row>

      <Row
        gutter={[24, 16]}
        className='pt-4 border-t border-gray-200'
      >
        <Col span={24}>
          <div className='flex justify-end space-x-3'>
            <Button
              size='large'
              className='px-6'
              onClick={props.onCloseDrawer}
            >
              Cancel
            </Button>
            <Button
              type='primary'
              size='large'
              htmlType='submit'
              loading={isLoading}
              
            >
              {props.id ? "Update Page" : "Create Page"}
            </Button>
          </div>
        </Col>
      </Row>
    </Form>
  );
}
