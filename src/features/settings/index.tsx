import React, { useState } from "react";
import SectionHeader from "../applications/components/section-header";
import { banner, profile } from "../../assets/img/Index";
import CustomButton from "../../components/custom-ui/custom-button";
import { SquarePen, Trash, Upload } from "lucide-react";
import CustomInput from "../../components/custom-ui/custom-input";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";

const Settings: React.FC = () => {
  const [userDetails] = useState({
    userName: "GunaSheelan",
    firstName: "GunaSheelan",
    lastName: "ArullChevlan",
    userEmail: "gunasheelan16@gmail.com",
    phone: "+91 8489009293",
    role: "Full Stack Developer",
  });
  return (
    <main className="mt-3 px-3">
      <section>
        <SectionHeader
          title="Settings"
          buttonClass="bg-secondary text-white hover:bg-blue-500 hover:text-white py-5"
          label=""
        >
          Save Changes
        </SectionHeader>
      </section>

      <section className="mt-4 border-b pb-8">
        <img
          src={banner}
          alt="ApplyFlow career journey"
          className="w-full aspect-[3/1] lg:aspect-[6/1] rounded-xl object-cover object-center"
        />

        <div className="flex flex-col gap-4 px-3 pt-3 sm:flex-row sm:items-start sm:justify-between sm:px-6 sm:pt-4">
          <div className="flex min-w-0 items-start gap-3 sm:gap-5">
            <div className="relative -mt-12 shrink-0 sm:-mt-14 lg:-mt-16">
              <img
                src={profile}
                alt={userDetails.userName}
                className="size-20 rounded-full border-4 border-white object-cover shadow-md sm:size-24 lg:size-36"
              />
            </div>

            <div className="min-w-0 space-y-0.5">
              <h2 className="truncate text-lg font-semibold tracking-tight sm:text-xl lg:text-2xl">
                {userDetails.userName}
              </h2>

              <p className="break-all text-sm text-muted-foreground sm:text-base">{userDetails.userEmail}</p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <CustomButton
              buttonProps={{
                type: "button",
                variant: "outline",
                className: "flex-1 gap-2 rounded-lg sm:flex-none",
              }}
            >
              <Upload className="size-4" />
              Upload photo
            </CustomButton>

            <CustomButton
              buttonProps={{
                type: "button",
                variant: "outline",
                size: "icon",
                "aria-label": "Remove profile photo",
                className:
                  "rounded-lg border-red-200 text-red-500 hover:bg-red-50 hover:text-red-600 dark:border-red-900 dark:hover:bg-red-950",
              }}
            >
              <Trash className="size-4" />
            </CustomButton>
          </div>
        </div>
      </section>

      <section className="w-1/2 mt-3">
        <Card>
          <CardHeader className="flex items-center justify-between">
            <CardTitle>Personal Information</CardTitle>
            <CustomButton
              buttonProps={{
                variant: "outline",
              }}
            >
              <SquarePen />
              Edit
            </CustomButton>
          </CardHeader>
          <CardContent>
            <section className="flex gap-4 mb-4">
              <CustomInput
                type="text"
                value={userDetails.firstName}
                labelClass="text-muted-foreground"
                labelText="First Name"
                parentClass="flex-1"
                className="border-none ps-0"
              />
              <CustomInput
                type="text"
                value={userDetails.lastName}
                labelClass="text-muted-foreground"
                labelText="Last Name"
                parentClass="flex-1"
                className="border-none ps-0"
              />
            </section>

            <section className="flex gap-4 mb-4">
              <CustomInput
                type="text"
                value={userDetails.userEmail}
                labelClass="text-muted-foreground"
                labelText="Email Address"
                parentClass="flex-1"
                className="border-none ps-0"
              />
              <CustomInput
                type="text"
                value={userDetails.phone}
                labelClass="text-muted-foreground"
                labelText="Phone"
                parentClass="flex-1"
                className="border-none ps-0"
              />
            </section>

            <section className="mb-4">
              <CustomInput
                type="text"
                value={userDetails.role}
                labelClass="text-muted-foreground"
                labelText="Bio"
                parentClass=""
                className="border-none ps-0"
              />
            </section>
          </CardContent>
        </Card>
      </section>
    </main>
  );
};

export default Settings;
