# User.java

**Path:** `backend/src/main/java/com/enterprise/saas/backend/model/User.java`

## Purpose
Represents an authenticated Human or Administrator in the MongoDB cluster.

## Libraries & Dependencies
- `@Document`: Designates a Mongo collection.
- `UserDetails`: Implements Spring Security standard auth interface.

## How It Works
Extends `BaseEntity`. Stores `email`, `password` (Bcrypt hashed), and basic profile details. Provides `getAuthorities()` to Spring Security for Role-Based Access Control.