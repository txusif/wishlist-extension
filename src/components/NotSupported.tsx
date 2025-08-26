import React from "react";
import { AlertCircle } from "lucide-react";

export const NotSupported: React.FC = () => {
  return (
    <div className="w-80 h-96 flex items-center justify-center bg-dark-900 p-6">
      <div className="text-center">
        <AlertCircle className="w-12 h-12 mx-auto mb-4 text-yellow-500" />
        <h3 className="text-lg font-medium mb-2">Site Not Supported</h3>
        <p className="text-gray-400 text-sm mb-4">
          This site is not supported yet or you're not on a product page.
        </p>
        <div className="text-xs text-gray-500">
          <p className="mb-1">Supported sites:</p>
          <ul className="list-disc list-inside space-y-1">
            <li>Amazon India</li>
            <li>Flipkart</li>
            <li>Myntra</li>
          </ul>
        </div>
      </div>
    </div>
  );
};
