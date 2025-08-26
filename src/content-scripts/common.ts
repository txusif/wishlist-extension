import type { ProductData } from "../lib/types";

export const ProductExtractor = {
  cleanPrice(priceText: string): number {
    if (!priceText) return 0;
    // Remove all non-numeric characters except decimal point
    const cleaned = priceText.replace(/[^\d.]/g, "");
    return parseFloat(cleaned) || 0;
  },

  cleanText(text: string): string {
    if (!text) return "";
    return text.trim().replace(/\s+/g, " ");
  },

  isProductPage(): boolean {
    const hostname = window.location.hostname;
    const pathname = window.location.pathname;

    // Amazon product pages
    if (hostname.includes("amazon")) {
      return (
        pathname.includes("/dp/") ||
        pathname.includes("/gp/product/") ||
        pathname.includes("/product/")
      );
    }

    // Flipkart product pages
    if (hostname.includes("flipkart")) {
      return pathname.includes("/p/");
    }

    // Myntra product pages
    if (hostname.includes("myntra")) {
      return /\/\d+\/buy$/.test(pathname) || pathname.includes("/buy?");
    }

    // Ajio product pages
    if (hostname.includes("ajio")) {
      return pathname.includes("/p/");
    }

    // Nykaa product pages
    if (hostname.includes("nykaa")) {
      return pathname.includes("/p/");
    }

    return false;
  },

  detectSite(): string {
    const hostname = window.location.hostname;

    if (hostname.includes("amazon")) return "Amazon";
    if (hostname.includes("flipkart")) return "Flipkart";
    if (hostname.includes("myntra")) return "Myntra";
    if (hostname.includes("ajio")) return "Ajio";
    if (hostname.includes("nykaa")) return "Nykaa";

    return "Unknown";
  },

  extractMetaProperty(property: string): string {
    const meta = document.querySelector(`meta[property="${property}"]`);
    return meta?.getAttribute("content") || "";
  },

  extractMetaName(name: string): string {
    const meta = document.querySelector(`meta[name="${name}"]`);
    return meta?.getAttribute("content") || "";
  },

  // Generic product data extraction fallback
  extractGenericProductData(): ProductData | null {
    try {
      // Try to get data from Open Graph meta tags
      const name =
        this.extractMetaProperty("og:title") ||
        this.extractMetaName("twitter:title") ||
        document.title;

      const imageUrl =
        this.extractMetaProperty("og:image") ||
        this.extractMetaName("twitter:image");

      const description =
        this.extractMetaProperty("og:description") ||
        this.extractMetaName("description");

      // Try to find price in common locations
      const priceSelectors = [
        "[data-price]",
        ".price",
        '[class*="price"]',
        '[id*="price"]',
      ];

      let price = 0;
      for (const selector of priceSelectors) {
        const priceElement = document.querySelector(selector);
        if (priceElement) {
          const priceText =
            priceElement.textContent ||
            priceElement.getAttribute("data-price") ||
            "";
          price = this.cleanPrice(priceText);
          if (price > 0) break;
        }
      }

      if (!name) return null;

      return {
        name: this.cleanText(name),
        link: window.location.href,
        source: this.detectSite(),
        image_url: imageUrl,
        price,
        category: "General",
        priority: "Medium",
      };
    } catch (error) {
      console.error("Error extracting generic product data:", error);
      return null;
    }
  },
};

// Global message listener for all content scripts
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "getProductData") {
    // This will be overridden by site-specific scripts
    const productData = ProductExtractor.extractGenericProductData();
    sendResponse(productData);
  }

  if (request.action === "checkSupport") {
    const isSupported = ProductExtractor.isProductPage();
    sendResponse({
      supported: isSupported,
      site: ProductExtractor.detectSite(),
    });
  }
});
