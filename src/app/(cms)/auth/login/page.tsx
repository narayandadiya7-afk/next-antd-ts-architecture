"use client";

import React from "react";
import {
  Form,
  Input,
  Button,
  Card,
  Typography,
  Space,
  Divider,
  message,
} from "antd";
import {
  UserOutlined,
  LockOutlined,
  LoginOutlined,
  ArrowLeftOutlined,
} from "@ant-design/icons";
import Link from "next/link";
import { redirect, useRouter } from "next/navigation";
import Image from "next/image";
import useFetch from "@/hooks/useFetch";
import AuthUtil from "@/lib/utils/auth";
import { TResponseModel, TUser } from "@/types";
import { SIGNIN } from "@/lib/api/api.constanst";
import { eResultCode } from "@/lib/services/enum";
import EncryptUtils from "@/lib/services/encrypt";
import { AdminRoutes } from "@/lib/services/constants";

const { Text } = Typography;

interface LoginFormData {
  email: string;
  password: string;
}

export default function LoginPage() {
  const [form] = Form.useForm();
  const [isLoading, setIsLoading] = React.useState(false);
  const router = useRouter();

  const { post } = useFetch();

  const onFinish = async (values: TUser) => {
    try {
      setIsLoading(true);
      const encryptedPassword = EncryptUtils.encrypt(values.password as string);
      // Prepare payload for API request
      const payload = {
        data: {
          emailId: values.emailId,
          password: encryptedPassword,
        },
      };

      // Make API request for sign-in
      const response: TResponseModel = await post(SIGNIN, payload);

      // Handle API response
      const { dataResponse, data } = response;
      const { returnCode, description } = dataResponse;

      if (returnCode === eResultCode.SUCCESS) {
        AuthUtil.setToken(data as string);

        // Display success toast
        message.success("Login successful! Welcome back.");

        router.push(AdminRoutes.DASHBOARD);
        

        setIsLoading(false);
        // Redirect to dashboard after a brief delay
        //  setTimeout(async () => {
        //    const menus = await getMenuHierarchyList();
        //    if (menus?.[0]?.entityUrl) {
        //      Utils.redirectUrl(menus?.[0]?.entityUrl);
        //    } else {

        //    }
        //  }, 700);
      } else {
        // Display error toast
        message.error(description || "Login failed. Please try again.");
        setIsLoading(false);
      }
    } catch (error) {
      console.error("Login error:", error);
      message.error("An unexpected error occurred. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className='min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 via-indigo-100 to-purple-100 p-4'>
      <div className='w-full max-w-md relative'>
        {/* Back to Website */}
        <Link
          href='/'
          className='absolute -top-10 left-0 flex items-center gap-1 text-sm font-medium text-gray-600 hover:text-blue-600 transition-colors'
        >
          <ArrowLeftOutlined /> Back to Website
        </Link>

        <Card
          className='shadow-2xl rounded-2xl border-0 !backdrop-blur-xl !bg-white'
        >
          {/* Logo + Heading */}
          <div className='text-center mb-8'>
            <Image
              src='/images/logo-large.svg'
              alt='FiveSplash Logo'
              width={160}
              height={60}
              className='mx-auto mb-5'
            />
            <Text className='block text-gray-700 text-lg font-medium'>
              Welcome Back 👋
            </Text>
            <Text
              type='secondary'
              className='text-sm'
            >
              Sign in to manage your FiveSplash CMS
            </Text>
          </div>

          {/* Login Form */}
          <Form
            form={form}
            name='login'
            layout='vertical'
            onFinish={onFinish}
            size='large'
            requiredMark={false}
          >
            <Form.Item
              name='emailId'
              label={<span className='text-gray-700 font-medium'>Email</span>}
              rules={[
                { required: true, message: "Please enter your email address" },
                {
                  type: "email",
                  message: "Please enter a valid email address",
                },
              ]}
            >
              <Input
                prefix={<UserOutlined className='text-gray-400' />}
                placeholder='Enter your email'
                className='rounded-lg h-12'
              />
            </Form.Item>

            <Form.Item
              name='password'
              label={
                <span className='text-gray-700 font-medium'>Password</span>
              }
              rules={[
                { required: true, message: "Please enter your password" },
                { min: 6, message: "Password must be at least 6 characters" },
              ]}
            >
              <Input.Password
                prefix={<LockOutlined className='text-gray-400' />}
                placeholder='Enter your password'
                className='rounded-lg h-12'
              />
            </Form.Item>

            {/* Forgot Password */}
            <div className='flex justify-end mb-4'>
              <Link
                href='/auth/forgot-password'
                className='text-blue-600 hover:text-blue-700 text-sm font-medium transition-colors'
              >
                Forgot password?
              </Link>
            </div>

            {/* Submit Button */}
            <Form.Item>
              <Button
                type='primary'
                htmlType='submit'
                loading={isLoading}
                block
                className='h-12 rounded-lg text-base font-semibold transition-all hover:scale-[1.02]'
                style={{
                  background:
                    "linear-gradient(135deg, #2563eb 0%, #7c3aed 100%)",
                  border: "none",
                  boxShadow: "0 4px 14px 0 rgba(99, 102, 241, 0.3)",
                }}
                icon={<LoginOutlined />}
              >
                {isLoading ? "Signing in..." : "Sign In"}
              </Button>
            </Form.Item>
          </Form>
        </Card>

        {/* Footer */}
        <div className='text-center mt-6'>
          <Space
            direction='vertical'
            size='small'
          >
            <Text
              type='secondary'
              className='text-xs'
            >
              © {new Date().getFullYear()} FiveSplash. All rights reserved.
            </Text>
          </Space>
        </div>
      </div>
    </div>
  );
}
