import React, { useEffect, useState } from "react";
import { LoadingState } from "../components/LoadingState";
import { NotSupported } from "../components/NotSupported";
import ProductForm from "../components/ProductForm";
import type { ProductData } from "../lib/types";

interface AppState {
  loading: boolean;
  productData: ProductData | null;
  supported: boolean;
}

const App: React.FC = () => {
  const [state, setState] = useState<AppState>({
    loading: true,
    productData: null,
    supported: false,
  });

  useEffect(() => {
    detectProduct();
  }, []);

  const detectProduct = async () => {
    try {
      const tabs = await chrome.tabs.query({
        active: true,
        currentWindow: true,
      });
      const tab = tabs[0];

      if (!tab.id) {
        setState({ loading: false, productData: null, supported: false });
        return;
      }

      chrome.tabs.sendMessage(
        tab.id,
        { action: "getProductData" },
        (response) => {
          if (chrome.runtime.lastError) {
            setState({ loading: false, productData: null, supported: false });
            return;
          }

          setState({
            loading: false,
            productData: response,
            supported: !!response,
          });
        }
      );
    } catch (error) {
      console.error("Error detecting product:", error);
      setState({ loading: false, productData: null, supported: false });
    }
  };

  if (state.loading) {
    return <LoadingState />;
  }

  if (!state.supported || !state.productData) {
    return <NotSupported />;
  }

  return <ProductForm productData={state.productData} />;
};

export default App;
