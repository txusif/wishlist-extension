import React from "react";
import { Loader2 } from "lucide-react";

export const LoadingState: React.FC = () => {
  return (
    <div className="w-80 h-96 flex items-center justify-center bg-dark-900">
      <div className="text-center">
        <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4 text-primary-500" />
        <p className="text-gray-400">Detecting product...</p>
      </div>
    </div>
  );
};
