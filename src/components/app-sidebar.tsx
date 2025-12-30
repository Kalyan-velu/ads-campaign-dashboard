"use client";
import {
  Analytics01FreeIcons,
  DashboardBrowsingFreeIcons,
  MegaphoneIcon,
  SchoolReportCardFreeIcons,
} from "@hugeicons/core-free-icons";
import {HugeiconsIcon} from "@hugeicons/react";
import {usePathname} from "next/dist/client/components/navigation";
import Link from "next/link";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "./ui/sidebar";

const items = [
  {
    title: "Dashboard",
    url: "/",
    icon: DashboardBrowsingFreeIcons, // Global overview
  },
  {
    title: "Campaigns",
    url: "/campaigns",
    icon: MegaphoneIcon, // List/Management
  },
  {
    title: "Performance",
    url: "/analytics",
    icon: Analytics01FreeIcons, // Global Insights
  },
  {
    title: "Reports",
    url: "/reports",
    icon: SchoolReportCardFreeIcons, // Exportable data
  },
];

const AppSidebar = () => {
  return (
    <Sidebar variant={"sidebar"} collapsible={"icon"}>
      <SidebarHeader
        className={"group-data-[collapsible=icon]:p-0.5! items-center"}
      >
        <div className="flex items-center gap-3 px-4  py-3 group-data-[collapsible=icon]:p-0!">
          <div className="flex aspect-square p-2 group-data-[collapsible=icon]:p-1.5! items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="size-6 group-data-[collapsible=icon]:size-5"
            >
              <title>Mixo Ads</title>
              <path d="M4 20V10L12 18L20 10V20" />
            </svg>
          </div>
          <div className="flex flex-col gap-0.5 group-data-[collapsible=icon]:hidden leading-none">
            <span className="font-bold text-lg tracking-tight">Mixo Ads</span>
          </div>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup className={"p-0 group-data-[collapsible=icon]:p-2!"}>
          <SidebarGroupContent>
            <AppSidebarMenu />
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
};

const AppSidebarMenu = () => {
  const pathname = usePathname();
  const pathnameArray = pathname.split("/");
  return (
    <SidebarMenu>
      {items.map((item) => {
        const itemPathArray = item.url.split("/");

        const currentPath = pathnameArray[pathnameArray.length - 1];
        const itemPath = itemPathArray[itemPathArray.length - 1];

        const isActive = itemPath === currentPath;
        return (
          <SidebarMenuItem key={item.title}>
            <SidebarMenuButton
              isActive={isActive}
              size={"lg"}
              className={"relative "}
              render={<Link href={item.url} />}
            >
              <HugeiconsIcon icon={item.icon} />
              <span>{item.title}</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        );
      })}
    </SidebarMenu>
  );
};

export default AppSidebar;
