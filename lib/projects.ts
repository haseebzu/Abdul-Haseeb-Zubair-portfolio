export type Project = {
  slug: string;
  name: string;
  shortLabel: string;
  category: string;
  year: string;
  client?: string;
  location?: string;
  status?: string;
  summary: string;
  problem: string;
  solution: string;
  impact: string;
  highlights?: string[];
  demonstrates: string[];
  stack: string[];
  gradient: string;
  ctaLabel: string;
  links: {
    demo?: string;
    github?: string;
  };
  videoDemo?: {
    title: string;
    src?: string;
    embedUrl?: string;
    externalUrl?: string;
  };
  caseStudy?: {
    overview?: {
      projectType?: string;
      domain?: string;
      focus?: string;
    };
    lifecycle?: string[];
    capabilities?: Array<{
      title: string;
      body: string;
    }>;
    aiFeatures?: Array<{
      title: string;
      body: string;
    }>;
    architecture?: {
      frontend?: string[];
      backend?: string[];
      database?: string;
      authentication?: string;
      additionalServices?: string[];
      notes?: string[];
      diagram?: string;
    };
    challenges?: Array<{
      title: string;
      body: string;
    }>;
    testing?: string[];
    context?: string;
    takeaway?: string;
  };
};

export const projects: Project[] = [
  {
    slug: "osd-apparels-website",
    name: "OSD Apparels",
    shortLabel: "OSD Apparels",
    category: "Digital Business & Lead Management Platform for an Apparel Manufacturer",
    year: "2026",
    status: "Functional Platform",
    summary:
      "OSD Apparels is a full-stack digital platform for an apparel manufacturing business, combining a customer-facing website with a separate internal administration system for enquiries, content, and business operations.",
    problem:
      "An export-oriented apparel manufacturer needs more than a brochure website. Prospective buyers must understand products, services, printing capabilities, sustainability standards, and custom production workflows, while the business also needs a structured way to capture and manage incoming production enquiries internally.",
    solution:
      "I designed OSD Apparels as two connected Next.js applications: a public business website for product discovery, services, certifications, blog content, and quotation requests, and a protected admin portal for managing enquiries, contacts, blog posts, testimonials, and site settings. The platform connects customer discovery with structured lead capture, file uploads, email communication, and internal follow-up.",
    impact:
      "The project turns a traditional manufacturing website into a connected business system, giving the business a structured workflow for customer acquisition, quotation requests, content management, and internal administration. The live site has 3,000+ Google search impressions and 1,000+ clicks.",
    highlights: [
      "Live public website with 3,000+ Google search impressions and 1,000+ clicks, plus products, services, capabilities, sustainability, certifications, testimonials, blog content, and contact flows",
      "Structured enquiry and quotation system for apparel production requests",
      "Reference file upload handling for design, artwork, and manufacturing attachments",
      "Internal admin portal for quotes, contacts, blog posts, testimonials, and site settings",
      "Supabase-backed database and authentication foundation",
      "Cloudflare R2-ready object storage for enquiry media",
      "Transactional company-notification and customer-confirmation emails",
      "Content revalidation workflow after administrative updates"
    ],
    demonstrates: [
      "Custom Business Software",
      "Lead Management Workflows",
      "Public + Internal App Architecture",
      "Transactional Email Integration",
      "Cloud File Upload Systems",
      "Supabase-Backed Full-Stack Development"
    ],
    stack: [
      "Next.js 16",
      "React 19",
      "App Router",
      "Tailwind CSS 4",
      "Framer Motion",
      "React Hook Form",
      "Zod",
      "Lucide React",
      "Supabase",
      "PostgreSQL",
      "Cloudflare R2",
      "AWS S3 SDK",
      "Nodemailer",
      "React Email"
    ],
    gradient:
      "linear-gradient(135deg, rgba(255,255,255,0.12), rgba(120,120,120,0.24), rgba(20,20,20,0.96))",
    ctaLabel: "View Live Demo",
    links: {
      demo: "https://osdapprels.com"
    },
    caseStudy: {
      overview: {
        projectType: "Custom Business Software",
        domain: "Apparel Manufacturing / Export",
        focus:
          "Public business platform, structured enquiry capture, internal administration, and connected business workflows"
      },
      lifecycle: [
        "Business Presentation",
        "Product Discovery",
        "Customer Enquiry",
        "Validation & Sanitization",
        "File Processing",
        "Database Storage",
        "Email Notification",
        "Internal Management"
      ],
      capabilities: [
        {
          title: "Customer-Facing Business Website",
          body:
            "The public platform helps prospective buyers explore the manufacturer through company information, services, products, printing capabilities, sustainability details, certifications, testimonials, blog content, and contact flows."
        },
        {
          title: "Structured Enquiry & Quotation System",
          body:
            "Instead of relying on a simple contact form, the system captures enquiry details relevant to apparel production such as company, quantity, fabric, decoration requirements, country, and project description."
        },
        {
          title: "Product Discovery Layer",
          body:
            "Products are organized into product families and categories so buyers can navigate manufacturing options more clearly while keeping the catalog separate from the broader presentation layer."
        },
        {
          title: "Reference File Uploads",
          body:
            "Customers can attach design references, product images, artwork, or manufacturing examples so those materials stay connected to the original enquiry record."
        },
        {
          title: "Internal Admin Portal",
          body:
            "Authorized users can manage quotation enquiries, contact submissions, testimonials, blog posts, and site settings through a separate protected administration application."
        },
        {
          title: "Content Management & Revalidation",
          body:
            "Selected public content is database-backed, while administrative updates can trigger revalidation so supported website content refreshes without manual rebuild workflows."
        }
      ],
      architecture: {
        frontend: [
          "Next.js 16",
          "React 19",
          "App Router",
          "Tailwind CSS 4",
          "Framer Motion",
          "React Hook Form",
          "Zod",
          "Lucide React"
        ],
        backend: [
          "Next.js Server / API Routes",
          "Supabase",
          "PostgreSQL",
          "Supabase Authentication",
          "Supabase Row-Level Security",
          "Nodemailer",
          "React Email"
        ],
        database:
          "Supabase provides the primary database and authentication layer for enquiries, enquiry files, blog posts, testimonials, administrator users, contacts, and site settings.",
        authentication:
          "Administrative access is protected through authenticated Supabase users, administrator allowlisting, database-backed admin records, and role-oriented user profiles.",
        additionalServices: [
          "Cloudflare R2 object storage",
          "AWS S3 SDK for media handling",
          "SMTP-based transactional email"
        ],
        notes: [
          "The platform is designed as two connected applications: a public website and a separate admin portal.",
          "Structured enquiries move through validation, storage, file handling, and email notification workflows instead of being treated as raw form submissions.",
          "Selected content can use database-backed retrieval with fallback/local content where needed."
        ],
        diagram: `OSD APPARELS PLATFORM
  ->
Public Website (Products / Services / Blog / Quote & Enquiry Forms)
  ->
Business Services (Validation / Auth / Email / File Handling / Content APIs)
  ->
Supabase + Cloudflare R2 + SMTP
  ->
Admin Portal (Quotes / Contacts / Blogs / Testimonials / Settings)`
      },
      challenges: [
        {
          title: "Designing Beyond a Brochure Website",
          body:
            "The project needed to support customer acquisition and internal business management together, rather than presenting the public website as a disconnected marketing layer."
        },
        {
          title: "Structuring Production Enquiries",
          body:
            "Apparel requests often need richer context than a normal contact form, so the enquiry process had to capture production-relevant information and file references in a reusable structure."
        },
        {
          title: "Separating Public and Internal Concerns",
          body:
            "The public experience and the admin portal needed clear boundaries while still sharing underlying business infrastructure, data, and communication workflows."
        },
        {
          title: "Content Flexibility Without Overengineering",
          body:
            "The system needed a practical mix of database-backed content and fallback/local content so the platform remained resilient while still supporting a path toward fuller CMS-style management."
        }
      ],
      testing: [
        "Form validation and sanitization flows",
        "Protected admin access patterns",
        "Content update and revalidation workflows",
        "Transactional email and enquiry-processing paths"
      ],
      context:
        "OSD Apparels demonstrates how a manufacturing company website can evolve into a custom business platform that supports customer acquisition, structured lead capture, content operations, and internal administration rather than stopping at a static presentation layer.",
      takeaway:
        "This project reflects my approach to business software: connect the public-facing experience with structured data, protected internal tools, communication workflows, and operational needs so the software supports how the business actually works."
    }
  },
  {
    slug: "outfitit",
    name: "OUTFITIT",
    shortLabel: "OUTFITIT",
    category: "E-Commerce & Retail Management Platform",
    year: "2026",
    client: "UK Client",
    location: "United Kingdom",
    status: "Live and Running",
    summary:
      "OUTFITIT is a full-stack commerce platform that combines a modern customer storefront with dedicated admin and manager portals for products, orders, customers, discounts, product drops, and day-to-day retail operations.",
    problem:
      "A growing e-commerce brand needs more than an attractive storefront. As products, customers, promotions, orders, and staff grow, the business also needs structured systems for catalog management, commerce operations, staff workflows, and internal decision-making behind the customer shopping experience.",
    solution:
      "I designed OUTFITIT as a connected commerce management system with three primary experiences: a customer storefront for product discovery, accounts, wishlist, cart, checkout, and order history; a manager portal for day-to-day catalog, order, and customer operations; and an admin portal for products, drops, discounts, analytics, staff, and platform settings.",
    impact:
      "The result is a live platform successfully running for a UK client, giving customers a polished shopping experience while giving the business a stronger operational foundation for managing products, promotions, orders, staff, and commerce workflows through one connected software platform.",
    highlights: [
      "Customer storefront for product discovery, shopping, wishlist, cart, checkout, and order history",
      "Manager portal for day-to-day catalog, order, and customer operations",
      "Admin portal for products, drops, discounts, orders, analytics, staff, and settings",
      "Checkout experience with delivery selection, payment selection, and animated live card preview UI",
      "Role-oriented application structure across customer, manager, and administrator flows",
      "Modular service layer for products, orders, drops, discounts, staff, reviews, and support",
      "Supabase-ready authentication and backend services",
      "Seed-data fallbacks for resilient local development"
    ],
    demonstrates: [
      "E-Commerce Platform Development",
      "Customer Storefront Experience",
      "Checkout and Account Flows",
      "Admin Portal Architecture",
      "Manager Operations Portal",
      "Supabase-Ready Full-Stack Systems"
    ],
    stack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS 4",
      "Supabase",
      "Lucide React",
      "Zod"
    ],
    gradient:
      "linear-gradient(135deg, rgba(255,255,255,0.12), rgba(95,95,95,0.36), rgba(20,20,20,0.96))",
    ctaLabel: "View Live Platform",
    links: {
      demo: "https://outfitit-9i1v.vercel.app/"
    },
    caseStudy: {
      overview: {
        projectType: "Full-Stack Commerce Platform",
        domain: "E-Commerce / Retail Management",
        focus:
          "Customer storefront, role-specific business portals, commerce operations, and full-stack application architecture"
      },
      lifecycle: [
        "Product Discovery",
        "Evaluation",
        "Wishlist / Cart",
        "Checkout",
        "Order History",
        "Manager Operations",
        "Admin Control",
        "Analytics & Settings"
      ],
      capabilities: [
        {
          title: "Customer Storefront",
          body:
            "Customers can browse products, explore product detail pages, manage wishlists, register and authenticate, use the cart and checkout flows, and review order history inside one connected shopping experience."
        },
        {
          title: "Manager Portal",
          body:
            "Managers work through a dedicated operational interface for catalog, order, customer, and store-management tasks rather than being forced into the same interface used by customers."
        },
        {
          title: "Admin Portal",
          body:
            "The administrative workspace provides broader control over products, drops, discounts, customers, orders, analytics, staff, and platform settings."
        },
        {
          title: "Role-Oriented Experiences",
          body:
            "The platform is structured around how different users interact with the business, separating customer, manager, and administrator experiences instead of collapsing them into one generic application."
        },
        {
          title: "Checkout Experience",
          body:
            "The checkout flow includes delivery selection, payment selection, credit-card entry, and an animated live card preview to create a more polished commerce experience."
        },
        {
          title: "Resilient Development Architecture",
          body:
            "Several services support seed-data fallbacks so the interface can continue working during development when backend tables or services are unavailable."
        }
      ],
      architecture: {
        frontend: [
          "Next.js 16",
          "React 19",
          "TypeScript",
          "Tailwind CSS 4",
          "Lucide React",
          "Zod"
        ],
        backend: [
          "Next.js Route Handlers",
          "Supabase service integration",
          "Modular service layer"
        ],
        database:
          "Supabase and PostgreSQL provide the data and authentication foundation for products, orders, drops, discounts, customers, staff, and account workflows.",
        authentication:
          "Customer authentication is integrated through Supabase helpers and shared authentication context, supporting account flows such as login, registration, password reset, and protected account experiences.",
        additionalServices: [
          "Service modules for products, orders, drops, discounts, staff, reviews, and support",
          "Vercel deployment architecture",
          "Local seed-data fallback support"
        ],
        notes: [
          "The App Router is organized with route groups for shop, account, checkout, admin, and manager experiences.",
          "The service layer separates business logic from presentation concerns so domain functionality remains more modular.",
          "The platform is intentionally designed around customer-facing and internal operational responsibilities together."
        ],
        diagram: `Customer Experience
  ->
Storefront -> Account -> Cart -> Checkout
  ->
Business Operations
  ->
Manager Portal -> Admin Portal
  ->
Application Layer
  ->
Next.js Route Handlers -> Service Layer
  ->
Supabase -> PostgreSQL`
      },
      challenges: [
        {
          title: "Combining Storefront and Operations",
          body:
            "The platform needed to support both the customer shopping journey and the business workflows behind products, orders, promotions, and staff operations."
        },
        {
          title: "Designing for Multiple Roles",
          body:
            "Customers, managers, and administrators each needed a different experience, so the product architecture had to reflect distinct responsibilities instead of sharing one generic interface."
        },
        {
          title: "Keeping Commerce Logic Modular",
          body:
            "Products, orders, drops, discounts, customers, staff, and support all needed clean service boundaries so the application could scale beyond a simple storefront."
        },
        {
          title: "Representing Current Scope Honestly",
          body:
            "The checkout architecture is prepared for live provider integration, but the case study needed to clearly distinguish the implemented payment UI from production payment capture that has not yet been added."
        }
      ],
      testing: [
        "Commerce flow validation across storefront, account, and checkout experiences",
        "Role-specific routing and portal behavior",
        "Seed-data fallback scenarios for local development",
        "Frontend payment and card-entry interaction testing"
      ],
      context:
        "OUTFITIT is a portfolio engineering project that demonstrates the architecture and product experience of a modern commerce platform. It is live and running for a UK client, while still clearly distinguishing implemented functionality from future integrations such as live Stripe payment capture.",
      takeaway:
        "OUTFITIT shows how I approach digital commerce as a software system, not just a storefront, by combining customer-facing product experience with role-specific management interfaces, authentication, data architecture, and operational workflows."
    }
  },
  {
    slug: "procurement-saas-platform",
    name: "ProcureSense AI",
    shortLabel: "ProcureSense AI",
    category: "AI-Assisted Procurement Management Platform",
    year: "2026",
    status: "Live Demo Available",
    summary:
      "ProcureSense AI is a multi-tenant B2B procurement platform designed to centralize vendor management, sourcing, bidding, contracts, purchase orders, invoices, analytics, and AI-assisted procurement workflows in one system.",
    problem:
      "Procurement operations involve vendors, RFQs, bids, contracts, purchase orders, invoices, reporting, and multiple levels of user access. When those activities are spread across spreadsheets, email, documents, and disconnected tools, visibility and consistency across the procurement lifecycle become much harder to maintain.",
    solution:
      "I built ProcureSense AI as a full-stack platform with role-based portals for administrators, procurement officers, and vendors. The system covers vendor onboarding, RFQ management, bidding, vendor comparison, purchase orders, contracts, vendor invoices, invoice matching, dashboards, reporting, notifications, audit logs, and AI-assisted features through a multi-provider LLM service layer.",
    impact:
      "The project demonstrates how a complex procurement lifecycle can be modeled as one structured business application instead of a collection of disconnected pages. It shows full-stack business software engineering across multi-tenancy, permissions, relational data, analytics, AI integration, and modular backend architecture.",
    highlights: [
      "Multi-tenant procurement platform with role-based access for Admin, Procurement Officer, and Vendor users",
      "Centralized vendor management, RFQ workflows, bidding, vendor comparison, and supplier selection flows",
      "Purchase order, contract, vendor invoice, and invoice-matching modules connected to the same procurement lifecycle",
      "Dashboard and analytics interfaces for procurement activity and spend visibility",
      "AI-assisted capabilities including chatbot functionality and procurement-oriented analysis",
      "Multi-provider LLM integration with OpenAI, Google Gemini and xAI Grok behind one service layer",
      "Audit logs, notifications, and scheduled reporting to support operational oversight",
      "JWT authentication, backend authorization, and PostgreSQL-backed relational modeling",
      "Testing and quality evaluation including coverage work and mutation testing with Stryker"
    ],
    demonstrates: [
      "Multi-Tenant B2B Architecture",
      "Complex Procurement Business Logic",
      "Role-Based Systems",
      "Analytics and Reporting",
      "AI Integration Inside Business Software",
      "Database-Centered Workflow Design"
    ],
    stack: [
      "React 18",
      "Vite",
      "Tailwind CSS",
      "React Router",
      "Axios",
      "Recharts",
      "Framer Motion",
      "GSAP",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "JWT",
      "bcrypt",
      "OpenAI API",
      "Google Gemini",
      "xAI Grok",
      "Nodemailer",
      "Multer"
    ],
    gradient:
      "linear-gradient(135deg, rgba(255,255,255,0.14), rgba(20,20,20,0.95) 65%)",
    ctaLabel: "View Live Demo",
    links: {
      demo: "https://procuresense-ai.vercel.app/"
    },
    caseStudy: {
      overview: {
        projectType: "Full-Stack Business Application / Academic Capstone",
        domain: "Procurement & B2B Software",
        focus:
          "Full-stack software engineering, business logic, database-backed workflows, analytics, and AI integration"
      },
      lifecycle: [
        "Vendor Onboarding",
        "RFQ Creation",
        "Vendor Bidding",
        "Bid & Vendor Comparison",
        "Supplier Selection",
        "Purchase Order",
        "Contract Management",
        "Invoice Processing",
        "Invoice Matching",
        "Procurement Analytics"
      ],
      capabilities: [
        {
          title: "Vendor Management",
          body:
            "Centralized vendor onboarding and supplier profile management create one structured vendor layer that can be reused across RFQs, bidding, purchasing, contracts, invoices, and vendor analysis."
        },
        {
          title: "RFQ & Bidding",
          body:
            "Procurement officers can create Requests for Quotation and manage sourcing workflows, while vendors participate in bidding and procurement teams compare submitted responses."
        },
        {
          title: "Vendor Comparison",
          body:
            "The platform supports decision-oriented comparison views so procurement teams can evaluate supplier options instead of just storing responses."
        },
        {
          title: "Purchase Order Management",
          body:
            "Purchase orders are handled as part of the wider procurement lifecycle, keeping sourcing decisions and purchasing activity inside the same business system."
        },
        {
          title: "Contract Management",
          body:
            "Supplier agreements are managed alongside procurement records to keep continuity between vendor selection, purchasing, and supplier relationships."
        },
        {
          title: "Vendor Invoice Processing",
          body:
            "Invoices are processed within the same application and connected to procurement records, including invoice-matching functionality for validation against related purchasing data."
        }
      ],
      aiFeatures: [
        {
          title: "AI Chatbot",
          body:
            "The platform includes chatbot functionality using a multi-provider LLM service layer to demonstrate how AI capabilities can live inside a larger business application."
        },
        {
          title: "Multi-Provider LLM Integration",
          body:
            "OpenAI, Google Gemini, and xAI Grok providers can be switched behind one service layer without changing business logic."
        },
        {
          title: "Invoice Matching Assistance",
          body:
            "AI-assisted invoice processing supports invoice evaluation and matching while staying connected to the wider purchasing context."
        },
        {
          title: "Spend Analysis",
          body:
            "Analytics-oriented functionality creates a foundation for procurement insight and spend analysis rather than limiting the product to transactional record-keeping."
        }
      ],
      architecture: {
        frontend: [
          "React 18",
          "Vite",
          "React Router",
          "Tailwind CSS",
          "Axios",
          "Recharts",
          "Framer Motion",
          "GSAP"
        ],
        backend: [
          "Node.js",
          "Express.js",
          "JWT",
          "bcryptjs",
          "Multer",
          "Nodemailer",
          "Multi-provider LLM service layer with OpenAI, Google Gemini, and xAI Grok"
        ],
        database:
          "PostgreSQL is used as the core relational database to model strongly related procurement entities such as organizations, users, roles, vendors, RFQs, bids, contracts, purchase orders, and invoices.",
        authentication:
          "Authentication uses JWT-based access control with bcrypt-hashed passwords, backend middleware, and route guards to enforce role-based authorization.",
        additionalServices: [
          "Email notifications with Nodemailer",
          "File handling with Multer",
          "REST APIs across modular business domains"
        ],
        notes: [
          "Separate route groups support authentication, tenants, users, roles, vendors, RFQs, bids, contracts, purchase orders, dashboards, analytics, invoice matching, notifications, audit logs, reports, and chatbot functionality.",
          "The frontend serves multiple personas and communicates with the backend through modular REST APIs.",
          "Multi-tenancy introduces tenant-level data separation, organization-specific records, role management, and authorization boundaries."
        ],
        diagram: `Users (Admin / Procurement Officer / Vendor)
  ->
React Frontend (Portals / Dashboards / Procurement UI / Analytics)
  ->
REST API
  ->
Node.js / Express (Auth / Vendors / RFQs / Bids / Contracts / Purchase Orders / Invoices / Analytics / Notifications / Audit Logs)
  ->
PostgreSQL + Multi-Provider LLM Service + Email Service`
      },
      challenges: [
        {
          title: "Modeling a Complex Business Domain",
          body:
            "The application needed to represent relationships between vendors, RFQs, bids, contracts, purchase orders, invoices, users, and organizations instead of being designed as isolated screens."
        },
        {
          title: "Supporting Multiple User Types",
          body:
            "Administrators, procurement professionals, and external vendors all need different interfaces, permissions, and capabilities across both frontend and backend layers."
        },
        {
          title: "Building a Modular Backend",
          body:
            "With many business capabilities, the backend had to be separated into domain-specific route groups and modules rather than becoming one unmaintainable API layer."
        },
        {
          title: "Integrating AI Into Traditional Business Software",
          body:
            "AI capabilities still had to operate within authentication, APIs, databases, user interfaces, and business rules instead of living outside the product architecture."
        },
        {
          title: "Connecting Transactions With Analytics",
          body:
            "The system had to do more than store activity. It also needed dashboards, comparisons, and analytical views that help users understand procurement performance."
        }
      ],
      testing: [
        "Unit and integration-style testing",
        "Coverage analysis",
        "Mutation testing with Stryker"
      ],
      context:
        "ProcureSense AI was developed as a Final Year Project / academic capstone to explore the architecture and implementation of a realistic procurement platform with multiple business modules rather than to present hypothetical commercial deployment as real-world production usage.",
      takeaway:
        "ProcureSense AI demonstrates how I approach business software as a system rather than a collection of pages, combining procurement domain logic, multi-role access, multi-tenancy, relational data, analytics, AI features, notifications, reporting, and testing within one full-stack application."
    }
  },
  {
    slug: "insightlens",
    name: "InsightLens",
    shortLabel: "InsightLens",
    category: "AI-Powered Business Analytics",
    year: "2026",
    status: "Portfolio Project",
    summary:
      "InsightLens is a multi-tenant business analytics platform that turns CSV and Excel data into verified analytics, forecasts, dashboards, reports, recommendations, and AI-powered explanations.",
    problem:
      "Businesses want AI help with operational data, but giving an LLM unrestricted access to raw datasets can create inconsistent calculations, unpredictable queries, misunderstood business context, and answers that are difficult to verify.",
    solution:
      "I designed InsightLens around a governed analytics workflow: users import versioned datasets, profile and map their business meaning, run deterministic analytical calculations, and then use AI to explain those verified results in natural language. The AI receives structured requests and calculated outputs rather than unrestricted raw records or arbitrary database access.",
    impact:
      "The product separates numerical truth from generative explanation. It gives business users an approachable way to explore data while keeping calculations traceable, reproducible, and connected to the dataset version and semantic mapping that produced them.",
    highlights: [
      "CSV and XLSX ingestion with immutable dataset versions",
      "Data profiling for types, distributions, missing values, and dataset characteristics",
      "Semantic mapping for dates, metrics, dimensions, and business entities",
      "Deterministic analytics for trends, rankings, comparisons, distributions, correlations, anomalies, moving averages, and forecasts",
      "Grounded AI explanations built from validated analysis requests and calculated results",
      "Organization-scoped workspaces, users, memberships, datasets, analyses, and audit records",
      "Reusable dashboards, recommendations, and downloadable reports",
      "Background processing for work that should not block a single HTTP request"
    ],
    demonstrates: [
      "Full-Stack Product Engineering",
      "B2B SaaS Architecture",
      "Analytics Engineering",
      "Governed AI Integration",
      "Data Versioning & Provenance",
      "Background Job Processing"
    ],
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Python",
      "FastAPI",
      "PostgreSQL",
      "MinIO",
      "Redis",
      "Celery",
      "Gemini",
      "OpenRouter",
      "Docker"
    ],
    gradient:
      "linear-gradient(135deg, rgba(16,16,16,1), rgba(70,70,70,0.92), rgba(220,220,220,0.2))",
    ctaLabel: "Explore InsightLens",
    links: {},
    videoDemo: {
      src: "/images/InsightLens Live Demo.mp4",
      title: "InsightLens Live Demo"
    },
    caseStudy: {
      overview: {
        projectType: "AI Business Analytics SaaS",
        domain: "Business Intelligence / Data Analytics",
        focus:
          "Full-stack system design, deterministic analytics, governed AI explanations, and multi-tenant data architecture"
      },
      lifecycle: [
        "Import CSV/XLSX Data",
        "Create Immutable Dataset Version",
        "Profile Dataset",
        "Map Business Semantics",
        "Run Verified Analytics",
        "Generate Grounded AI Explanation",
        "Save Dashboard, Recommendation, or Report"
      ],
      capabilities: [
        {
          title: "Versioned Dataset Import",
          body:
            "Operational CSV and XLSX files enter a controlled analytics workspace as immutable dataset versions, preserving the exact source behind every later analysis."
        },
        {
          title: "Data Profiling & Semantic Mapping",
          body:
            "The platform identifies data characteristics and lets users map technical columns to business concepts such as dates, metrics, dimensions, and entities before analysis begins."
        },
        {
          title: "Deterministic Analytics Engine",
          body:
            "Rankings, trends, period comparisons, distributions, correlations, moving averages, anomaly detection, and baseline forecasting are calculated by controlled analytics functions rather than generated by an LLM."
        },
        {
          title: "Dashboards, Recommendations & Reports",
          body:
            "Verified outputs can become reusable dashboards, actionable recommendations, and stakeholder-ready reports instead of remaining one-off exploratory results."
        }
      ],
      aiFeatures: [
        {
          title: "AI That Explains Verified Results",
          body:
            "AI receives validated analysis requests and calculated results, then turns them into natural-language explanations for decision-makers without becoming the numerical source of truth."
        },
        {
          title: "Controlled AI Boundary",
          body:
            "The architecture keeps AI isolated from unrestricted raw dataset records and arbitrary SQL generation, creating a clearer boundary between computation and generative explanation."
        }
      ],
      architecture: {
        frontend: [
          "Next.js workspace for organization-scoped analytics workflows",
          "React and TypeScript interfaces for dashboards, reports, and AI explanations"
        ],
        backend: [
          "FastAPI services for ingestion, analytics, metadata, and AI orchestration",
          "Celery workers for background file processing and longer-running work"
        ],
        database:
          "PostgreSQL stores application metadata, organizations, memberships, dataset records, semantic mappings, analyses, dashboards, and audit data.",
        authentication:
          "Organization-scoped users and memberships provide the foundation for isolated multi-tenant workspaces.",
        additionalServices: [
          "MinIO for source datasets and generated artifacts",
          "Redis for task infrastructure",
          "Gemini / OpenRouter for the AI explanation layer",
          "Docker and Docker Compose for multi-service development and deployment"
        ],
        notes: [
          "Analytics calculates the facts; AI explains them.",
          "Dataset versions, mappings, and calculated results preserve the provenance needed for traceable analytics.",
          "Additional production controls would be required before exposing sensitive customer data publicly."
        ],
        diagram: `CSV / XLSX
  -> Dataset Ingestion
  -> Immutable Dataset Version
  -> Data Profiling
  -> Semantic Mapping
  -> Analytics Engine
  -> Calculated Result
  -> AI Explanation
  -> Dashboards / Reports / Recommendations`
      },
      challenges: [
        {
          title: "Keeping Calculations Reliable",
          body:
            "The central design decision was to keep numerical calculation inside deterministic analytics functions, so a language model does not invent figures or become the system of record."
        },
        {
          title: "Connecting Data to Business Meaning",
          body:
            "Raw columns such as revenue, order_date, country, and customer_id only become useful to a product when they are mapped to validated business concepts."
        },
        {
          title: "Designing for Multi-Tenant Isolation",
          body:
            "Organizations, memberships, datasets, analyses, and audit records are scoped to isolated workspaces so the platform can support multiple business teams."
        },
        {
          title: "Moving Long Work Off the Request Path",
          body:
            "Ingestion and longer-running processing are handled through workers and queue infrastructure rather than forcing a user to wait for one HTTP request to finish."
        }
      ],
      testing: [
        "Dataset ingestion and immutable version creation",
        "Data profiling and semantic mapping workflows",
        "Analytics calculations and result provenance",
        "Organization-scoped access patterns",
        "AI explanation flows built from validated results"
      ],
      context:
        "InsightLens is a production-style portfolio application demonstrating full-stack business software, analytics engineering, and governed AI integration. The core workflow is represented here honestly; advanced data connectors, sharing capabilities, and custom analytics remain future scope.",
      takeaway:
        "InsightLens demonstrates my approach to AI-powered business software: understand the business problem first, build reliable application and data architecture around it, and introduce AI only where it adds meaningful value."
    }
  },
  {
    slug: "company-internal-brain",
    name: "KnowFlow",
    shortLabel: "KnowFlow",
    category: "AI Knowledge System for Internal Company Documents",
    year: "2026",
    status: "Core application complete; production hardening in progress",
    summary:
      "KnowFlow is an AI-powered internal knowledge platform that helps employees find reliable answers from company documents using natural-language questions, grounded responses, and source citations.",
    problem:
      "As companies grow, important knowledge becomes scattered across PDFs, Word documents, policies, reports, manuals, and internal documentation. Employees may know the information exists, but locating the exact answer is slow, while generic AI chat systems risk generating responses without reliable grounding in approved company materials.",
    solution:
      "I designed and built KnowFlow as a full-stack Retrieval-Augmented Generation system. Administrators upload and manage internal documents, the platform parses and chunks them, generates embeddings, indexes them in Qdrant, and then retrieves relevant evidence before the language model generates a final cited answer for employees.",
    impact:
      "The project demonstrates how generative AI can be integrated into a real business application instead of operating as a standalone chatbot. It turns scattered company documents into searchable, conversational business knowledge while keeping answers grounded, traceable, and observable.",
    highlights: [
      "Internal AI chat for natural-language questions against company documents",
      "Document management for upload, processing, indexing, and removal",
      "Grounded answer generation with citations back to source material",
      "Semantic retrieval through Qdrant vector search",
      "Role-based access control for employees and administrators",
      "Analytics and feedback tracking for query quality, latency, and usage",
      "Insufficient-evidence handling to avoid unsupported answers",
      "Separated relational and vector storage architecture"
    ],
    demonstrates: [
      "RAG",
      "LLM Integration",
      "Vector Search",
      "Document Processing",
      "AI Application Development"
    ],
    stack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Python",
      "FastAPI",
      "SQLAlchemy",
      "Alembic",
      "PostgreSQL",
      "Qdrant",
      "Sentence Transformers",
      "OpenAI-compatible LLM Provider",
      "PyMuPDF",
      "python-docx"
    ],
    gradient:
      "linear-gradient(135deg, rgba(11,11,11,1), rgba(75,75,75,0.68), rgba(120,120,120,0.5))",
    ctaLabel: "Explore the AI System",
    links: {},
    videoDemo: {
      title: "KnowFlow Live Demo",
      embedUrl: "https://www.youtube-nocookie.com/embed/j_5mc-OngkI?rel=0",
      externalUrl: "https://youtu.be/j_5mc-OngkI?si=Mt4HeZn1JURGo8u1"
    },
    caseStudy: {
      overview: {
        projectType: "Portfolio / Product Engineering Project",
        domain: "Enterprise RAG / Internal Knowledge Systems",
        focus:
          "Full-stack AI product engineering across retrieval, grounding, document ingestion, analytics, and role-based knowledge workflows"
      },
      lifecycle: [
        "Upload",
        "Process",
        "Embed",
        "Index",
        "Ask",
        "Retrieve",
        "Generate",
        "Cite",
        "Analyze"
      ],
      capabilities: [
        {
          title: "Internal AI Chat",
          body:
            "Employees ask questions in natural language instead of manually searching documents, and the interface returns generated answers alongside source references for verification."
        },
        {
          title: "Document Management",
          body:
            "Administrators can upload, edit, process, index, and remove company documents through a protected management interface supporting PDF, DOCX, TXT, and Markdown files."
        },
        {
          title: "Grounded Answer Generation",
          body:
            "The language model is instructed to answer using retrieved company information, and the system can return an insufficient-evidence response when the knowledge base does not support a confident answer."
        },
        {
          title: "Semantic Search",
          body:
            "KnowFlow uses embeddings and Qdrant to retrieve relevant information by semantic similarity, so employees do not need to match the exact wording used in the source document."
        },
        {
          title: "Source Citations",
          body:
            "Retrieved chunks remain connected to their source documents so generated responses can surface citations that trace the answer back to supporting company material."
        },
        {
          title: "Analytics & Feedback",
          body:
            "Administrators can review query volume, latency, failed queries, insufficient-evidence responses, estimated AI cost, feedback, and recent usage activity to understand system quality."
        }
      ],
      aiFeatures: [
        {
          title: "Retrieval-Augmented Generation",
          body:
            "KnowFlow retrieves relevant company context before generation so answers are based on indexed documents rather than general model knowledge."
        },
        {
          title: "Insufficient-Evidence Handling",
          body:
            "The system is intentionally allowed to refuse unsupported answers when retrieval does not provide enough evidence, improving reliability for internal business use."
        },
        {
          title: "Provider Abstraction",
          body:
            "Embedding and generation workflows are designed behind service abstractions so future model-provider changes can happen with less coupling."
        }
      ],
      architecture: {
        frontend: [
          "Next.js",
          "TypeScript",
          "Tailwind CSS"
        ],
        backend: [
          "Python",
          "FastAPI",
          "SQLAlchemy",
          "Alembic"
        ],
        database:
          "PostgreSQL stores structured application data such as users, authentication state, documents, metadata, queries, analytics, and feedback, while Qdrant stores vector embeddings for semantic retrieval.",
        authentication:
          "The application includes authenticated access with role-aware authorization so employee-facing chat and admin-facing document and analytics interfaces remain properly separated.",
        additionalServices: [
          "Qdrant vector database",
          "Sentence Transformers for embeddings",
          "OpenAI-compatible LLM provider",
          "PyMuPDF and python-docx for document extraction"
        ],
        notes: [
          "The ingestion pipeline preserves enough metadata for retrieved chunks to remain traceable back to their original documents.",
          "Structured relational storage and vector retrieval are intentionally separated instead of forcing one database to handle both responsibilities.",
          "Analytics and feedback are treated as part of the product rather than as an afterthought to the chat interface."
        ],
        diagram: `Company Documents
  ->
Upload Layer
  ->
Parsing & Normalization
  ->
Text Chunking
  ->
Embedding Generation
  ->
Qdrant Vector Database

User Question
  ->
Query Embedding
  ->
Semantic Retrieval
  ->
Relevant Context
  ->
LLM
  ->
Grounded AI Response
  ->
Answer + Citations
  ->
Analytics & Feedback`
      },
      challenges: [
        {
          title: "Building the Full Ingestion Pipeline",
          body:
            "Document upload was only the first step. The harder engineering problem was preserving metadata across parsing, normalization, chunking, embedding, indexing, retrieval, and generation."
        },
        {
          title: "Connecting Responses to Source Material",
          body:
            "A useful enterprise knowledge system cannot stop at generated text, so retrieved chunks had to maintain document relationships for meaningful citations."
        },
        {
          title: "Handling Unknown Answers",
          body:
            "The system needed to acknowledge when the knowledge base did not contain sufficient evidence rather than pretending every question could be answered confidently."
        },
        {
          title: "Observing AI System Quality",
          body:
            "Beyond the chat interface, the product also needed logging, analytics, and feedback collection so administrators can understand where retrieval and answer quality are strong or weak."
        }
      ],
      testing: [
        "Document ingestion and processing workflows",
        "Role-based access patterns for employees and administrators",
        "Retrieval and citation behavior",
        "Analytics, logging, and insufficient-evidence handling"
      ],
      context:
        "KnowFlow is presented honestly as a portfolio / product engineering project with the core application complete and production hardening still in progress. Current limitations include no OCR for scanned PDFs, vector-only retrieval, browser-local conversation history, no streaming responses, and heuristic cost estimation.",
      takeaway:
        "KnowFlow shows how I approach AI applications as full business systems by combining document management, semantic retrieval, grounded generation, citations, analytics, access control, and product architecture into one internal knowledge platform."
    }
  },
  {
    slug: "ai-analytics-copilot",
    name: "AI Analytics Copilot",
    shortLabel: "Analytics Copilot",
    category: "AI Application",
    year: "2025",
    summary:
      "A natural-language analytics interface that helps decision-makers explore business data through questions, explanations, and guided analysis.",
    problem:
      "Business data existed, but turning it into useful answers still depended on predefined dashboards or manual analysis that made deeper exploration slower and less accessible.",
    solution:
      "I built an AI-assisted analytics workflow that lets users ask questions about business performance, surface relevant data, and receive explainable responses instead of relying entirely on static reporting views.",
    impact:
      "The product made business intelligence more approachable for non-technical users while keeping the underlying data visible enough to support better decisions.",
    demonstrates: [
      "AI Analytics",
      "Business Intelligence",
      "LLM Integration",
      "Data Visualization",
      "Full-Stack AI"
    ],
    stack: ["Python", "FastAPI", "React", "OpenAI API", "PostgreSQL"],
    gradient:
      "linear-gradient(135deg, rgba(25,25,25,1), rgba(110,110,110,0.8), rgba(230,230,230,0.18))",
    ctaLabel: "Explore the Analytics Copilot",
    links: {}
  }
];
