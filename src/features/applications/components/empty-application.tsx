import React from "react";
import { emptyApplication } from "../../../assets/img/Index";
import { Button } from "@base-ui/react/button";
import { Plus } from "lucide-react";
import { Card } from "../../../components/ui/card";

const EmptyApplication: React.FC = () => {
  return (
    <Card className="mt-3">
      <main className="flex flex-col items-center justify-center  min-h-[400px]">
        <img
          src={emptyApplication}
          alt="empty-application"
          className="size-60 object-contain "
        />
        <h4 className="font-sans font-semibold text-2xl -mt-10">
          No applications yet
        </h4>
        <p className="mt-1 text-muted-foreground">
          Start tracking your job applications to stay organized
          <span className="block text-center">and never miss an update.</span>
        </p>
        <div>
          <Button className="bg-secondary text-white text-md px-1 py-2 mt-2 rounded flex items-center gap-1">
            <Plus size={18} />
            Add your first application
          </Button>
        </div>
      </main>
    </Card>
  );
};

export default EmptyApplication;
