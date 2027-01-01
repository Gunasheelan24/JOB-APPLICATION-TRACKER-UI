import React, { useState } from "react";
import CustomButton from "../../components/custom-ui/custom-button";
import SectionHeader from "../applications/components/section-header";
import SettingsRow from "./components/setting-row";
import { banner, profile } from "../../assets/img/Index";
import {
  SquarePen,
  Trash,
  Upload,
  UserRound,
  LockKeyhole,
  Palette,
  Bell,
  Cookie,
  ChevronRight,
  Sun,
  Moon,
} from "lucide-react";
import CustomInput from "../../components/custom-ui/custom-input";

const Settings: React.FC = () => {
  const [userDetails] = useState({
    userName: "GunaSheelan",
    firstName: "GunaSheelan",
    lastName: "ArullChevlan",
    userEmail: "gunasheelan16@gmail.com",
    phone: "+91 8489009293",
    role: "Full Stack Developer",
  });

  const [activeSection, setActiveSection] = useState("profile");
  const [theme, setTheme] = useState<"light" | "dark">("light");

  const [notifications, setNotifications] = useState({
    email: true,
    push: false,
    security: true,
    updates: false,
  });

  const [cookies, setCookies] = useState({
    essential: true,
    analytics: false,
    marketing: false,
  });

  const navigation = [
    { id: "profile", label: "Personal Information", icon: UserRound },
    { id: "security", label: "Password & Security", icon: LockKeyhole },
    { id: "appearance", label: "Appearance", icon: Palette },
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "cookies", label: "Privacy & Cookies", icon: Cookie },
  ];

  const toggleNotification = (key: keyof typeof notifications) => {
    setNotifications((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const toggleCookie = (key: keyof typeof cookies) => {
    if (key === "essential") return;

    setCookies((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const Toggle = ({
    checked,
    onChange,
    disabled = false,
  }: {
    checked: boolean;
    onChange: () => void;
    disabled?: boolean;
  }) => (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      disabled={disabled}
      onClick={onChange}
      className={`relative h-7 w-12 shrink-0 rounded-full transition-colors duration-200 ${
        checked ? "bg-[#0071e3]" : "bg-[#d1d5db] dark:bg-[#4a5565]"
      } ${disabled ? "cursor-not-allowed opacity-60" : "cursor-pointer"}`}
    >
      <span
        className={`absolute left-[3px] top-[3px] size-[22px] rounded-full bg-white shadow-sm transition-transform duration-200 ${
          checked ? "translate-x-5" : "translate-x-0"
        }`}
      />
    </button>
  );

  const SettingsRow = ({
    title,
    description,
    children,
  }: {
    title: string;
    description: string;
    children: React.ReactNode;
  }) => (
    <div className="flex items-center justify-between gap-5 py-5">
      <div className="min-w-0">
        <h3 className="text-[14px] font-medium text-[#1d1d1f] dark:text-white">{title}</h3>
        <p className="mt-1 text-[13px] leading-5 text-[#86868b]">{description}</p>
      </div>
      {children}
    </div>
  );

  return (
    <main className="min-h-screen bg-[#f5f5f7] px-4 py-6 text-[#1d1d1f] dark:bg-[#101010] dark:text-white sm:px-6 lg:px-10">
      <div className="mx-auto max-w-6xl">
        <section className="mb-8">
          <SectionHeader
            title="Settings"
            buttonClass="bg-[#0071e3] text-white hover:bg-[#0077ed] rounded-full px-6"
            label=""
          >
            Save Changes
          </SectionHeader>

          <p className="mt-2 text-sm text-[#86868b]">Manage your account, preferences and privacy.</p>
        </section>

        <section className="mb-8 overflow-hidden rounded-2xl bg-white shadow-sm dark:bg-[#1c1c1e]">
          <img src={banner} alt="Profile cover" className="h-32 w-full object-cover sm:h-44 lg:h-52" />

          <div className="flex flex-col gap-5 px-5 pb-6 sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <div className="flex min-w-0 items-end gap-4">
              <img
                src={profile}
                alt={userDetails.userName}
                className="-mt-10 size-20 shrink-0 rounded-full border-4 border-white object-cover dark:border-[#1c1c1e] sm:-mt-12 sm:size-24"
              />

              <div className="min-w-0 pb-1">
                <h2 className="truncate text-xl font-semibold tracking-tight">{userDetails.userName}</h2>
                <p className="mt-1 truncate text-sm text-[#86868b]">{userDetails.userEmail}</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <CustomButton
                buttonProps={{
                  type: "button",
                  variant: "outline",
                  className: "rounded-full gap-2",
                }}
              >
                <Upload className="size-4" />
                Change Photo
              </CustomButton>

              <CustomButton
                buttonProps={{
                  type: "button",
                  variant: "outline",
                  size: "icon",
                  "aria-label": "Delete profile photo",
                  className: "rounded-full text-red-500",
                }}
              >
                <Trash className="size-4" />
              </CustomButton>
            </div>
          </div>
        </section>

        <section className="grid grid-cols-1 gap-6 lg:grid-cols-[250px_minmax(0,1fr)]">
          <aside className="h-fit rounded-2xl bg-white p-3 shadow-sm dark:bg-[#1c1c1e]">
            <p className="mb-3 px-3 pt-2 text-[11px] font-semibold uppercase tracking-wider text-[#86868b]">
              Account Settings
            </p>

            <nav className="space-y-1">
              {navigation.map((item) => {
                const Icon = item.icon;
                const isActive = activeSection === item.id;

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveSection(item.id)}
                    className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-[13px] transition ${
                      isActive
                        ? "bg-[#f0f0f2] font-semibold text-[#1d1d1f] dark:bg-[#333336] dark:text-white"
                        : "text-[#6e6e73] hover:bg-[#f5f5f7] dark:hover:bg-[#29292b]"
                    }`}
                  >
                    <Icon className="size-[17px] shrink-0" />
                    <span className="flex-1">{item.label}</span>
                    <ChevronRight className="size-4 opacity-50" />
                  </button>
                );
              })}
            </nav>
          </aside>

          <div className="min-w-0 rounded-2xl bg-white p-5 shadow-sm dark:bg-[#1c1c1e] sm:p-8">
            {activeSection === "profile" && (
              <section>
                <div className="mb-8 flex items-center justify-between">
                  <div>
                    <h2 className="text-2xl font-semibold tracking-tight">Personal Information</h2>
                    <p className="mt-2 text-sm text-[#86868b]">Update your personal details and account information.</p>
                  </div>

                  <button
                    type="button"
                    className="rounded-full p-2 text-[#0071e3] hover:bg-blue-50 dark:hover:bg-blue-950"
                    aria-label="Edit personal information"
                  >
                    <SquarePen className="size-5" />
                  </button>
                </div>

                <div className="grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2">
                  <CustomInput
                    type="text"
                    value={userDetails.firstName}
                    labelText="First Name"
                    labelClass="text-[#86868b] text-xs"
                    parentClass="w-full"
                    className="rounded-lg border-[#e5e5e7] bg-[#fafafa] dark:bg-[#242426]"
                  />

                  <CustomInput
                    type="text"
                    value={userDetails.lastName}
                    labelText="Last Name"
                    labelClass="text-[#86868b] text-xs"
                    parentClass="w-full"
                    className="rounded-lg border-[#e5e5e7] bg-[#fafafa] dark:bg-[#242426]"
                  />

                  <CustomInput
                    type="email"
                    value={userDetails.userEmail}
                    labelText="Email Address"
                    labelClass="text-[#86868b] text-xs"
                    parentClass="w-full"
                    className="rounded-lg border-[#e5e5e7] bg-[#fafafa] dark:bg-[#242426]"
                  />

                  <CustomInput
                    type="text"
                    value={userDetails.phone}
                    labelText="Phone Number"
                    labelClass="text-[#86868b] text-xs"
                    parentClass="w-full"
                    className="rounded-lg border-[#e5e5e7] bg-[#fafafa] dark:bg-[#242426]"
                  />

                  <div className="sm:col-span-2">
                    <CustomInput
                      type="text"
                      value={userDetails.role}
                      labelText="Bio"
                      labelClass="text-[#86868b] text-xs"
                      parentClass="w-full"
                      className="rounded-lg border-[#e5e5e7] bg-[#fafafa] dark:bg-[#242426]"
                    />
                  </div>
                </div>
              </section>
            )}

            {activeSection === "security" && (
              <section>
                <h2 className="text-2xl font-semibold tracking-tight">Password & Security</h2>
                <p className="mb-8 mt-2 text-sm text-[#86868b]">Keep your account safe with a strong password.</p>

                <div className="max-w-xl space-y-6">
                  <CustomInput
                    type="password"
                    value=""
                    labelText="Current Password"
                    labelClass="text-[#86868b] text-xs"
                    parentClass="w-full"
                    className="rounded-lg border-[#e5e5e7] bg-[#fafafa] dark:bg-[#242426]"
                  />

                  <CustomInput
                    type="password"
                    value=""
                    labelText="New Password"
                    labelClass="text-[#86868b] text-xs"
                    parentClass="w-full"
                    className="rounded-lg border-[#e5e5e7] bg-[#fafafa] dark:bg-[#242426]"
                  />

                  <CustomInput
                    type="password"
                    value=""
                    labelText="Confirm Password"
                    labelClass="text-[#86868b] text-xs"
                    parentClass="w-full"
                    className="rounded-lg border-[#e5e5e7] bg-[#fafafa] dark:bg-[#242426]"
                  />

                  <CustomButton
                    buttonProps={{
                      className: "rounded-full bg-[#0071e3] px-6 text-white hover:bg-[#0077ed]",
                    }}
                  >
                    Update Password
                  </CustomButton>
                </div>
              </section>
            )}

            {activeSection === "appearance" && (
              <section>
                <h2 className="text-2xl font-semibold tracking-tight">Appearance</h2>
                <p className="mb-8 mt-2 text-sm text-[#86868b]">Personalize your experience.</p>

                <h3 className="mb-4 text-sm font-medium">Display Theme</h3>

                <div className="grid max-w-xl grid-cols-2 gap-4">
                  <button
                    type="button"
                    onClick={() => setTheme("light")}
                    className={`rounded-xl border-2 p-5 text-left transition ${
                      theme === "light"
                        ? "border-[#0071e3] bg-blue-50/50 dark:bg-blue-950/20"
                        : "border-[#e5e5e7] dark:border-[#3a3a3c]"
                    }`}
                  >
                    <Sun className="mb-5 size-6" />
                    <p className="text-sm font-semibold">Light</p>
                    <p className="mt-1 text-xs text-[#86868b]">Bright appearance</p>
                  </button>

                  <button
                    type="button"
                    onClick={() => setTheme("dark")}
                    className={`rounded-xl border-2 p-5 text-left transition ${
                      theme === "dark"
                        ? "border-[#0071e3] bg-blue-50/50 dark:bg-blue-950/20"
                        : "border-[#e5e5e7] dark:border-[#3a3a3c]"
                    }`}
                  >
                    <Moon className="mb-5 size-6" />
                    <p className="text-sm font-semibold">Dark</p>
                    <p className="mt-1 text-xs text-[#86868b]">Dark appearance</p>
                  </button>
                </div>
              </section>
            )}

            {activeSection === "notifications" && (
              <section>
                <h2 className="text-2xl font-semibold tracking-tight">Notifications</h2>
                <p className="mb-5 mt-2 text-sm text-[#86868b]">Choose how you want to stay informed.</p>

                <div className="divide-y divide-[#e5e5e7] dark:divide-[#38383a]">
                  <SettingsRow title="Email Notifications" description="Receive important updates through email.">
                    <Toggle checked={notifications.email} onChange={() => toggleNotification("email")} />
                  </SettingsRow>

                  <SettingsRow title="Push Notifications" description="Receive notifications on your device.">
                    <Toggle checked={notifications.push} onChange={() => toggleNotification("push")} />
                  </SettingsRow>

                  <SettingsRow title="Security Alerts" description="Get notified about account activity.">
                    <Toggle checked={notifications.security} onChange={() => toggleNotification("security")} />
                  </SettingsRow>

                  <SettingsRow title="Product Updates" description="Stay informed about new features.">
                    <Toggle checked={notifications.updates} onChange={() => toggleNotification("updates")} />
                  </SettingsRow>
                </div>
              </section>
            )}

            {activeSection === "cookies" && (
              <section>
                <h2 className="text-2xl font-semibold tracking-tight">Privacy & Cookies</h2>
                <p className="mb-5 mt-2 text-sm text-[#86868b]">Control how your information and cookies are used.</p>

                <div className="divide-y divide-[#e5e5e7] dark:divide-[#38383a]">
                  <SettingsRow
                    title="Essential Cookies"
                    description="Required for the application to function properly."
                  >
                    <Toggle checked={cookies.essential} disabled onChange={() => toggleCookie("essential")} />
                  </SettingsRow>

                  <SettingsRow title="Analytics Cookies" description="Help improve application performance.">
                    <Toggle checked={cookies.analytics} onChange={() => toggleCookie("analytics")} />
                  </SettingsRow>

                  <SettingsRow title="Marketing Cookies" description="Help provide relevant content and experiences.">
                    <Toggle checked={cookies.marketing} onChange={() => toggleCookie("marketing")} />
                  </SettingsRow>
                </div>
              </section>
            )}
          </div>
        </section>

        <footer className="py-8 text-center">
          <p className="text-xs text-[#86868b]">© 2027 ApplyFlow. All rights reserved.</p>
        </footer>
      </div>
    </main>
  );
};

export default Settings;
