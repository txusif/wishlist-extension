import type { ProductData } from "../lib/types";

function extractProductData(): ProductData | null {
  try {
    const name =
      document.querySelector("#productTitle")?.textContent?.trim() || "";
    const priceElement = document.querySelector(".a-price-whole");
    const price = priceElement
      ? parseFloat(priceElement.textContent?.replace(/[^0-9.]/g, "") || "0")
      : 0;

    if (!name || !price) return null;

    return {
      name,
      link: window.location.href,
      source: "Amazon",
      image_url:
        (document.querySelector("#landingImage") as HTMLImageElement)?.src ||
        "",
      price,
      category: "Electronics",
      priority: "Medium",
    };
  } catch (error) {
    console.error("Error extracting Amazon product:", error);
    return null;
  }
}

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "getProductData") {
    const productData = extractProductData();
    sendResponse(productData);
  }
});
