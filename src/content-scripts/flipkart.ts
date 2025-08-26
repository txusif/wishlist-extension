import type { ProductData } from "../lib/types";

function extractProductData(): ProductData | null {
  try {
    // Check if we're on a product page
    if (!window.location.pathname.includes("/p/")) {
      return null;
    }

    // Extract product name
    const name =
      document.querySelector("h1 span")?.textContent?.trim() ||
      document.querySelector(".B_NuCI")?.textContent?.trim() ||
      document.querySelector("._35KyD6")?.textContent?.trim() ||
      "";

    // Extract price
    const priceElement =
      document.querySelector("._30jeq3._16Jk6d") ||
      document.querySelector("._1_WHN1") ||
      document.querySelector(".CEmiEU span");

    let price = 0;
    if (priceElement) {
      const priceText = priceElement.textContent?.replace(/[^0-9]/g, "") || "0";
      price = parseFloat(priceText) || 0;
    }

    // Extract image
    const imageUrl =
      (document.querySelector("._396cs4 img") as HTMLImageElement)?.src ||
      (document.querySelector("._2r_T1I img") as HTMLImageElement)?.src ||
      (document.querySelector(".q6DClP img") as HTMLImageElement)?.src ||
      "";

    // Extract category from breadcrumb
    const category = extractCategory();

    if (!name || !price) {
      return null;
    }

    return {
      name: cleanText(name),
      link: window.location.href,
      source: "Flipkart",
      image_url: imageUrl,
      price,
      category,
      priority: "Medium",
    };
  } catch (error) {
    console.error("Error extracting Flipkart product:", error);
    return null;
  }
}

function extractCategory(): string {
  // Try different breadcrumb selectors
  const breadcrumbSelectors = ["._1MR4o5 a", ".aMaAEs a", "._2whKao a"];

  for (const selector of breadcrumbSelectors) {
    const breadcrumbLinks = document.querySelectorAll(selector);
    if (breadcrumbLinks.length > 0) {
      // Usually the first or second breadcrumb is the main category
      const categoryText =
        breadcrumbLinks[0]?.textContent?.trim() ||
        breadcrumbLinks[1]?.textContent?.trim();
      if (categoryText && categoryText !== "Home") {
        return cleanText(categoryText);
      }
    }
  }

  return "Electronics"; // Default category
}

function cleanText(text: string): string {
  if (!text) return "";
  return text.trim().replace(/\s+/g, " ");
}

// Listen for messages from popup
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "getProductData") {
    const productData = extractProductData();
    sendResponse(productData);
  }
});

// Make function available globally for testing
(window as any).extractProductData = extractProductData;
