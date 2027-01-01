import React from "react";

interface SettingRowProps {
  title: string;
  description: string;
  children: React.ReactNode;
}

const SettingsRow: React.FC<SettingRowProps> = ({ title, description, children }) => (
  <div className="flex items-center justify-between gap-5 py-5">
    <div className="min-w-0">
      <h3 className="text-[14px] font-medium">{title}</h3>

      <p className="mt-1 text-[13px] text-[#86868b]">{description}</p>
    </div>

    {children}
  </div>
);

export default SettingsRow;
