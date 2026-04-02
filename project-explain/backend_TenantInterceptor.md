# TenantInterceptor.java

**Path:** `backend/src/main/java/com/enterprise/saas/backend/tenant/TenantInterceptor.java`

## Purpose
Extracts the tenant identifier from HTTP packet boundaries.

## Libraries & Dependencies
- `HandlerInterceptor`

## How It Works
Before a controller fires (`preHandle`), it grabs the `X-Tenant-ID` header off incoming requests and binds it to the `TenantContext`. After the request finishes (`afterCompletion`), it strictly clears the ThreadLocal, averting memory leaks.