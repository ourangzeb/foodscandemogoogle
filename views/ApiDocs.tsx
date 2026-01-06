
import React from 'react';
import SwaggerUI from 'swagger-ui-react';
import { FileCode, ExternalLink } from 'lucide-react';

const ApiDocs: React.FC = () => {
  // This spec is a comprehensive reconstruction of the FoodScan v2.0 API 
  // documentation provided in the migration text.
  const spec = {
    openapi: "3.0.0",
    info: {
      title: "FoodScan Pro v2.0 API Documentation",
      version: "2.0.0",
      description: "FoodScan Restaurant Management System API Documentation. This API provides endpoints for user authentication, menu management, order processing, and more.",
      contact: {
        name: "FoodScan Support",
        url: "https://foodscan.io",
        email: "support@foodscan.io"
      },
      license: {
        name: "MIT License",
        url: "https://opensource.org/licenses/MIT"
      }
    },
    servers: [
      { url: "http://localhost:5001", description: "Development Server" }
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT"
        }
      }
    },
    security: [{ bearerAuth: [] }],
    tags: [
      { name: "Authentication", description: "User login, registration, and account management" },
      { name: "Dashboard", description: "Administrative statistics and summaries" },
      { name: "Orders", description: "Order lifecycle management" },
      { name: "Kitchen", description: "Kitchen Display System (KDS) and prep tracking" },
      { name: "Items", description: "Menu items, categories, and variations" },
      { name: "Customers", description: "Customer profile and address management" },
      { name: "Settings", description: "System-wide configuration" }
    ],
    paths: {
      "/api/v1/auth/login": {
        post: {
          tags: ["Authentication"],
          summary: "User Login",
          description: "Authenticates a user and returns an access token.",
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    email: { type: "string", example: "admin@example.com" },
                    password: { type: "string", example: "123456" }
                  }
                }
              }
            }
          },
          responses: {
            "200": { description: "Successful login, returns JWT token" },
            "401": { description: "Invalid credentials" }
          }
        }
      },
      "/api/v1/admin/dashboard/total-sales": {
        get: {
          tags: ["Dashboard"],
          summary: "Get Total Sales",
          parameters: [
            { name: "first_date", in: "query", required: true, schema: { type: "string", format: "date" } },
            { name: "last_date", in: "query", required: true, schema: { type: "string", format: "date" } }
          ],
          responses: {
            "200": {
              description: "Returns total sales within date range",
              content: { "application/json": { schema: { type: "object", properties: { status: { type: "boolean" }, data: { type: "object", properties: { total_sales: { type: "string" } } } } } } }
            }
          }
        }
      },
      "/api/v1/admin/item": {
        get: {
          tags: ["Items"],
          summary: "List all items",
          responses: { "200": { description: "Returns list of menu items" } }
        },
        post: {
          tags: ["Items"],
          summary: "Create menu item",
          responses: { "201": { description: "Item created" } }
        }
      },
      "/api/v1/admin/kds-order": {
        get: {
          tags: ["Kitchen"],
          summary: "List active kitchen orders",
          responses: { "200": { description: "Returns pending/preparing orders for KDS" } }
        }
      },
      "/api/v1/admin/kds-order/{id}/change-status": {
        post: {
          tags: ["Kitchen"],
          summary: "Update order status",
          parameters: [
            { name: "id", in: "path", required: true, schema: { type: "string" } }
          ],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: { status: { type: "string", enum: ["PREPARING", "READY", "DONE"] } }
                }
              }
            }
          },
          responses: { "200": { description: "Status updated successfully" } }
        }
      },
      "/api/v1/admin/setting/company": {
        get: {
          tags: ["Settings"],
          summary: "Get Company Settings",
          responses: { "200": { description: "Success" } }
        },
        post: {
          tags: ["Settings"],
          summary: "Update Company Settings",
          responses: { "200": { description: "Updated" } }
        }
      }
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-slate-900 text-white rounded-2xl shadow-lg">
            <FileCode size={24} />
          </div>
          <div>
            <h2 className="text-2xl font-black text-slate-800 tracking-tight leading-none">API Documentation</h2>
            <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mt-2">OpenAPI 3.0 / Spring Boot Specification</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <a 
            href="http://localhost:5001/v3/api-docs" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-50 transition-all shadow-sm"
          >
            Raw JSON <ExternalLink size={14} />
          </a>
        </div>
      </div>

      <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-xl shadow-slate-200/40 overflow-hidden">
        <div className="p-4 bg-slate-50 border-b border-slate-100 flex items-center justify-between">
          <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Interactive API Explorer</span>
          <div className="flex gap-1">
            <div className="w-2 h-2 rounded-full bg-red-400"></div>
            <div className="w-2 h-2 rounded-full bg-amber-400"></div>
            <div className="w-2 h-2 rounded-full bg-green-400"></div>
          </div>
        </div>
        <div className="p-2 max-h-[calc(100vh-280px)] overflow-y-auto scrollbar-hide">
          <SwaggerUI spec={spec} />
        </div>
      </div>
    </div>
  );
};

export default ApiDocs;
