"use client";

import React, { useState } from "react";
import {
  Layout,
  Menu,
  Button,
  Avatar,
  Dropdown,
  Space,
  Typography,
  Badge,
} from "antd";
import {
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  DashboardOutlined,
  FileTextOutlined,
  PictureOutlined,
  SettingOutlined,
  UserOutlined,
  LogoutOutlined,
  BellOutlined,
  TeamOutlined,
  BarChartOutlined,
  MailOutlined,
  BankOutlined,
  TagOutlined,
  BookOutlined,
  NotificationOutlined,
  FolderOpenOutlined,
  BulbOutlined,
  GlobalOutlined,
  TrophyOutlined,
  CalendarOutlined,
  CommentOutlined,
  EnvironmentOutlined,
} from "@ant-design/icons";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { AdminRoutes, AuthRoutes } from "@/lib/services/constants";
import AuthUtil from "@/lib/utils/auth";

const { Header, Sider, Content } = Layout;
const { Text } = Typography;

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [collapsed, setCollapsed] = useState(false);
  const pathname = usePathname();

  // Enhanced menu items configuration with constants and better icons
  const menuItems = [
    {
      key: AdminRoutes.DASHBOARD,
      icon: <DashboardOutlined className='text-lg' />,
      label: (
        <Link
          href={AdminRoutes.DASHBOARD}
          className='text-sm font-medium'
        >
          Dashboard
        </Link>
      ),
    },
    {
      key: AdminRoutes.CONTENT,
      icon: <FileTextOutlined className='text-lg' />,
      label: <span className='text-sm font-medium'>Content Management</span>,
      children: [
        {
          key: AdminRoutes.CONTENT_PAGES,
          icon: <BookOutlined className='text-sm' />,
          label: (
            <Link
              href={AdminRoutes.CONTENT_PAGES}
              className='text-sm'
            >
              Pages
            </Link>
          ),
        },
      ],
    },
    {
      key: AdminRoutes.ENQUIRIES,
      icon: <MailOutlined className='text-lg' />,
      label: (
        <Link
          href={AdminRoutes.ENQUIRIES}
          className='text-sm font-medium'
        >
          Enquiries
        </Link>
      ),
    },
    {
      key: AdminRoutes.CAREERS,
      icon: <TeamOutlined className='text-lg' />,
      label: <span className='text-sm font-medium'>Careers</span>,
      children: [
        {
          key: AdminRoutes.CAREERS_OPENINGS,
          icon: <BankOutlined className='text-sm' />,
          label: (
            <Link
              href={AdminRoutes.CAREERS_OPENINGS}
              className='text-sm'
            >
              Openings
            </Link>
          ),
        },
        {
          key: AdminRoutes.CAREERS_APPLICATIONS,
          icon: <UserOutlined className='text-sm' />,
          label: (
            <Link
              href={AdminRoutes.CAREERS_APPLICATIONS}
              className='text-sm'
            >
              Applications
            </Link>
          ),
        },
      ],
    },
    {
      key: AdminRoutes.MEDIA,
      icon: <PictureOutlined className='text-lg' />,
      label: <span className='text-sm font-medium'>Media & Content</span>,
      children: [
        {
          key: AdminRoutes.MEDIA_SERVICES,
          icon: <TagOutlined className='text-sm' />,
          label: (
            <Link
              href={AdminRoutes.MEDIA_SERVICES}
              className='text-sm'
            >
              Services
            </Link>
          ),
        },
        {
          key: AdminRoutes.MEDIA_BLOGS,
          icon: <BookOutlined className='text-sm' />,
          label: (
            <Link
              href={AdminRoutes.MEDIA_BLOGS}
              className='text-sm'
            >
              Blogs
            </Link>
          ),
        },
        {
          key: AdminRoutes.MEDIA_NEWS,
          icon: <NotificationOutlined className='text-sm' />,
          label: (
            <Link
              href={AdminRoutes.MEDIA_NEWS}
              className='text-sm'
            >
              News
            </Link>
          ),
        },
        {
          key: AdminRoutes.MEDIA_CASE_STUDIES,
          icon: <FolderOpenOutlined className='text-sm' />,
          label: (
            <Link
              href={AdminRoutes.MEDIA_CASE_STUDIES}
              className='text-sm'
            >
              Case Studies
            </Link>
          ),
        },
        {
          key: AdminRoutes.MEDIA_OFFERINGS,
          icon: <BulbOutlined className='text-sm' />,
          label: (
            <Link
              href={AdminRoutes.MEDIA_OFFERINGS}
              className='text-sm'
            >
              Offerings
            </Link>
          ),
        },
        {
          key: AdminRoutes.MEDIA_SOLUTIONS,
          icon: <GlobalOutlined className='text-sm' />,
          label: (
            <Link
              href={AdminRoutes.MEDIA_SOLUTIONS}
              className='text-sm'
            >
              Solutions
            </Link>
          ),
        },
      ],
    },
    {
      key: "business-assets",
      icon: <BarChartOutlined className='text-lg' />,
      label: <span className='text-sm font-medium'>Business Assets</span>,
      children: [
        {
          key: AdminRoutes.MEDIA_INDUSTRIES,
          icon: <BankOutlined className='text-sm' />,
          label: (
            <Link
              href={AdminRoutes.MEDIA_INDUSTRIES}
              className='text-sm'
            >
              Industries
            </Link>
          ),
        },
        {
          key: AdminRoutes.MEDIA_BENEFITS,
          icon: <TrophyOutlined className='text-sm' />,
          label: (
            <Link
              href={AdminRoutes.MEDIA_BENEFITS}
              className='text-sm'
            >
              Benefits
            </Link>
          ),
        },
        {
          key: AdminRoutes.MEDIA_EVENTS,
          icon: <CalendarOutlined className='text-sm' />,
          label: (
            <Link
              href={AdminRoutes.MEDIA_EVENTS}
              className='text-sm'
            >
              Events
            </Link>
          ),
        },
        {
          key: AdminRoutes.MEDIA_TESTIMONIALS,
          icon: <CommentOutlined className='text-sm' />,
          label: (
            <Link
              href={AdminRoutes.MEDIA_TESTIMONIALS}
              className='text-sm'
            >
              Testimonials
            </Link>
          ),
        },
        {
          key: AdminRoutes.MEDIA_ACHIEVEMENTS,
          icon: <TrophyOutlined className='text-sm' />,
          label: (
            <Link
              href={AdminRoutes.MEDIA_ACHIEVEMENTS}
              className='text-sm'
            >
              Achievements
            </Link>
          ),
        },
        {
          key: AdminRoutes.MEDIA_LOCATIONS,
          icon: <EnvironmentOutlined className='text-sm' />,
          label: (
            <Link
              href={AdminRoutes.MEDIA_LOCATIONS}
              className='text-sm'
            >
              Locations
            </Link>
          ),
        },
        {
          key: AdminRoutes.MEDIA_LEADERSHIPS,
          icon: <TeamOutlined className='text-sm' />,
          label: (
            <Link
              href={AdminRoutes.MEDIA_LEADERSHIPS}
              className='text-sm'
            >
              Leaderships
            </Link>
          ),
        },
      ],
    },
  ];

  // Enhanced user dropdown menu
  const userMenuItems = [
    {
      key: AdminRoutes.PROFILE,
      icon: <UserOutlined />,
      label: (
        <Link
          href={AdminRoutes.PROFILE}
          className='!text-sm '
        >
          Profile
        </Link>
      ),
    },

    {
      key: "logout",
      icon: <LogoutOutlined />,
      label: (
        <Link
          href={AuthRoutes.LOGIN}
          className='!text-sm '
          onClick={() => AuthUtil.logout()}
        >
          Logout 
        </Link>
      ),
      danger: true,
    },
  ];

  const handleUserMenuClick = ({ key }: { key: string }) => {
    if (key === "logout") {
      // TODO: Implement logout logic
      console.log("Logout clicked");
    }
  };

  return (
    <Layout className='min-h-screen !bg-[var(--background-color)]'>
      {/* Sidebar */}
      <Sider
        trigger={null}
        collapsible
        collapsed={collapsed}
        width={250}
        collapsedWidth={80}
        className='!bg-white shadow-lg border-r border-gray-200'
      >
        {/* Logo/Brand */}
        <div
          className={`flex items-center h-[var(--header-height)] border-b border-gray-200 px-6 ${
            collapsed ? "justify-center" : "justify-start"
          }`}
        >
          <Image
            src='/images/logo-large.svg'
            alt='FiveSplash Logo'
            width={collapsed ? 80 : 170}
            height={25}
            className="!h-auto"
          />
        </div>

        {/* Navigation Menu */}
        <Menu
          mode='inline'
          selectedKeys={[pathname]}
          defaultOpenKeys={["/admin/content"]}
          items={menuItems}
          className={ `!h-[calc(100vh-var(--header-height))] overflow-auto border-0 sidebar`}
        />
      </Sider>

      <Layout className='flex-1 min-w-0'>
        {/* Header */}
        <Header className='!bg-white flex items-center justify-between border-b  border-gray-200 !pl-[10px]  !h-[var(--header-height)] shadow-sm'>
          <div className='flex items-center'>
            <Button
              type='text'
              icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
              onClick={() => setCollapsed(!collapsed)}
            />
          </div>

          <div className='flex items-center'>
            {/* User Menu */}
            <Dropdown
              menu={{
                items: userMenuItems,
                onClick: handleUserMenuClick,
              }}
              placement='bottomRight'
              trigger={["click"]}
            >
              <div className='flex !items-center p-2 !rounded-lg hover:!bg-gray-50 !cursor-pointer !transition-colors'>
                <Avatar
                  size='default'
                  icon={<UserOutlined />}
                />
              </div>
            </Dropdown>
          </div>
        </Header>

        {/* Main Content */}
        <Content className='h-[calc(100vh-var(--header-height))] overflow-auto'>
          <div className='p-4'>{children}</div>
        </Content>
      </Layout>
    </Layout>
  );
}
