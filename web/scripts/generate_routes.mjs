import fs from "node:fs";
import path from "node:path";

const webRoot = path.resolve(process.cwd());
const appRoot = path.join(webRoot, "src", "app");

/** @param {string} p */
function ensureDir(p) {
  fs.mkdirSync(p, { recursive: true });
}

/** @param {string} filePath */
function exists(filePath) {
  try {
    fs.accessSync(filePath, fs.constants.F_OK);
    return true;
  } catch {
    return false;
  }
}

/** @param {string} filePath @param {string} contents */
function writeIfMissing(filePath, contents) {
  if (exists(filePath)) return false;
  ensureDir(path.dirname(filePath));
  fs.writeFileSync(filePath, contents, "utf8");
  return true;
}

function page(title, hint) {
  return `import Link from "next/link";

export default function Page() {
  return (
    <main className="px-6 py-12 max-w-5xl mx-auto">
      <div className="rounded-[16px] bg-white border border-[#E1BFB2] p-8">
        <div className="text-[11px] font-medium uppercase tracking-[0.08em] text-[#E85D04] mb-3">
          Dealzy
        </div>
        <h1 className="text-3xl md:text-4xl font-black tracking-tight mb-3">${title}</h1>
        <p className="text-[#594137] mb-6">${hint}</p>
        <div className="flex flex-col sm:flex-row gap-3">
          <Link className="bg-[#E85D04] text-white px-6 py-3 rounded-[10px] font-bold text-center" href="/">
            Go to Landing
          </Link>
          <Link
            className="border border-[#E1BFB2] px-6 py-3 rounded-[10px] font-bold text-center hover:bg-[#F8F3EB]"
            href="/map"
          >
            Open Map
          </Link>
        </div>
      </div>
    </main>
  );
}
`;
}

const files = [
  // Public
  ["login/page.tsx", page("Login", "Single login for users, shops, brands, managers, and admins.")],
  ["signup/user/page.tsx", page("Sign up — User", "Create a user account, request location permission, then go to the map.")],
  ["signup/shop/page.tsx", page("Sign up — Shop Owner", "Multi-step registration (account → GPS → address → shop details → plan → payment).")],
  ["signup/brand/page.tsx", page("Sign up — Brand", "Register a brand HQ and choose a plan (Starter / Pro / Enterprise).")],
  ["forgot-password/page.tsx", page("Forgot password", "Reset password via email or phone OTP.")],
  ["about/page.tsx", page("About", "Mission, story, and India-first vision.")],
  ["contact/page.tsx", page("Contact", "Support, enquiries, and enterprise sales leads.")],

  // User-facing
  ["map/page.tsx", page("Deal Map", "Leaflet + OSM map with pins, filters, and bottom-sheet deal cards.")],
  ["shop/[shopId]/page.tsx", page("Shop Profile", "Shop details, deals, products teaser, directions, delivery, and loyalty card.")],
  ["brand/[brandId]/page.tsx", page("Brand Profile", "Brand HQ deals and nearby branches list with mini-map.")],
  ["shop/[shopId]/products/page.tsx", page("Mini Storefront", "Product listing grid with category filters and stock status.")],
  ["shop/[shopId]/products/[productId]/page.tsx", page("Product Details", "Gallery, attributes, pricing, and order actions.")],
  ["deal/[dealId]/page.tsx", page("Deal Details", "Deal info and redemption code (QR + alphanumeric).")],
  ["order/[shopId]/page.tsx", page("Order Delivery", "Choose delivery partner and route to partner flow/deep link.")],
  ["ride/[shopId]/page.tsx", page("Ride Booking", "Rapido ride options with shop destination pre-filled.")],
  ["saved/page.tsx", page("Saved Deals", "Bookmarked deals with active/expired status.")],
  ["redemptions/page.tsx", page("My Redemptions", "Redemption history with status and used codes.")],
  ["notifications/page.tsx", page("Notifications", "Alerts for new deals, flash sales, loyalty reminders, and expiries.")],
  ["profile/page.tsx", page("Profile", "Account info, saved locations, preferences, password, logout, delete account.")],
  ["loyalty/[shopId]/page.tsx", page("Loyalty Stamp Card", "Stamp progress with on-site GPS check and reward claim code.")],
  ["search/page.tsx", page("Search Results", "Search by location/category/keyword; show map + ranked results.")],

  // Shop dashboard
  ["dashboard/shop/page.tsx", page("Shop Dashboard", "Overview KPIs and quick actions (add deal/product/analytics).")],
  ["dashboard/shop/register/page.tsx", page("Shop Registration (GPS Flow)", "6-step registration flow for new shops.")],
  ["dashboard/shop/deals/page.tsx", page("Deal Management", "List active/paused/scheduled/expired deals with actions.")],
  ["dashboard/shop/deals/new/page.tsx", page("Create Deal", "Create a deal with type, validity, and optional product scope.")],
  ["dashboard/shop/deals/[dealId]/edit/page.tsx", page("Edit Deal", "Edit deal details; preview the user-facing deal card.")],
  ["dashboard/shop/products/page.tsx", page("Products", "Manage mini-storefront products.")],
  ["dashboard/shop/products/new/page.tsx", page("Add Product", "Add a product with category-specific JSONB attributes and images.")],
  ["dashboard/shop/products/[productId]/edit/page.tsx", page("Edit Product", "Edit product details, images, stock, and attributes.")],
  ["dashboard/shop/analytics/page.tsx", page("Shop Analytics", "Charts for impressions, clicks, redemptions, and orders.")],
  ["dashboard/shop/settings/page.tsx", page("Shop Settings", "Edit profile, hours, delivery toggle; view locked GPS pin.")],
  ["dashboard/shop/billing/page.tsx", page("Billing", "Plan details, renewals, payment history, invoices, upgrade/cancel.")],
  ["dashboard/shop/loyalty/page.tsx", page("Loyalty Manager", "Configure stamp cards and confirm reward redemptions.")],

  // Brand HQ
  ["dashboard/brand/page.tsx", page("Brand HQ Dashboard", "Overview across branches with quick actions.")],
  ["dashboard/brand/branches/page.tsx", page("Branches", "Manage branches, invites, and bulk uploads.")],
  ["dashboard/brand/branches/new/page.tsx", page("Add Branch", "Add branch with GPS capture and address flow.")],
  ["dashboard/brand/branches/[branchId]/edit/page.tsx", page("Edit Branch", "View locked pin; request updates through admin.")],
  ["dashboard/brand/deals/new/page.tsx", page("Publish Brand Deal", "Create deal and choose scope (all/city/selected/single).")],
  ["dashboard/brand/deals/page.tsx", page("Brand Deal Management", "Manage HQ deals and aggregate performance.")],
  ["dashboard/brand/analytics/page.tsx", page("Brand Analytics", "City/branch comparisons and top deals.")],
  ["dashboard/brand/settings/page.tsx", page("Brand Settings", "Edit brand profile, subscription, and access controls.")],

  // Branch manager
  ["dashboard/branch/page.tsx", page("Branch Manager Dashboard", "Local deals for one branch + branch analytics.")],

  // Admin
  ["admin/page.tsx", page("Admin Dashboard", "Platform-wide KPIs and pending approvals.")],
  ["admin/approvals/shops/page.tsx", page("Shop Approvals", "Approve/reject shops; highlight low GPS accuracy submissions.")],
  ["admin/approvals/brands/page.tsx", page("Brand Approvals", "Approve/reject brands; handle enterprise plan requests.")],
  ["admin/location-requests/page.tsx", page("Location Update Requests", "Review old vs new coordinates and approve/deny.")],
  ["admin/users/page.tsx", page("User Management", "Search and manage user accounts.")],
  ["admin/shops/page.tsx", page("Shop Management", "Manage shops, subscriptions, and suspensions.")],
  ["admin/brands/page.tsx", page("Brand Management", "Manage brands and enterprise contracts.")],
  ["admin/deals/page.tsx", page("Deal Moderation", "Review and moderate platform deals.")],
  ["admin/analytics/page.tsx", page("Platform Analytics", "Trends, heatmaps, and revenue breakdowns.")],
  ["admin/subscriptions/page.tsx", page("Subscriptions", "Renewals, churn, and revenue forecasting.")],
  ["admin/delivery-partners/page.tsx", page("Delivery Partner Config", "Manage partner integrations per city.")],
  ["admin/notifications/page.tsx", page("Notifications Broadcast", "Send targeted notifications by city/category/type.")],
  ["admin/support/page.tsx", page("Support", "Tickets, assignment, responses, escalation queue.")],
];

let created = 0;
for (const [rel, contents] of files) {
  const out = path.join(appRoot, rel);
  if (writeIfMissing(out, contents)) created += 1;
}

console.log(JSON.stringify({ created, total: files.length }, null, 2));

