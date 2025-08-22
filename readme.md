# next-routes-kits-kit

A comprehensive toolkit for Next.js routing - providing route constants generation and type-safe routing utilities.

## Features

🚀 **Route Constants Generator** - Automatically generate type-safe route constants from your App Directory  
🔧 **Type-Safe Utilities** - Build dynamic routes with full TypeScript support  
📁 **Monorepo Support** - Works seamlessly with monorepo structures  
⚡ **CLI & Configuration** - Flexible setup via CLI options or config files  

## Installation

```bash
npm install next-routes-kit
# or
yarn add next-routes-kit
```

## Quick Start

### 1. Generate Route Constants

```bash
# Basic usage
yarn generate-route-constants

# With custom options
yarn generate-route-constants --output ./src/lib --name routes.ts
```

### 2. Configure Routes

Create `route.json` files in your page directories:

```json
// src/app/dashboard/route.json
{
  "name": "Dashboard",
  "groupName": "Admin"
}
```

### 3. Use Generated Constants

```typescript
import { ROUTES } from './lib/routes';
import { buildRoute } from 'next-routes-kit';

// Static routes
<Link href={ROUTES.Dashboard}>Dashboard</Link>

// Dynamic routes with type safety
const userPath = buildRoute(ROUTES.User.Profile, { id: '123' });
<Link href={userPath}>User Profile</Link>
```

## Installation

```bash
npm install next-routes-kit
# or
yarn add next-routes-kit
```

## CLI Usage

### 1. CLI Options (Recommended)

```bash
# Basic usage
yarn generate-route-constants

# With options
yarn generate-route-constants --output ./src/constants --name routes.ts --input ./src/app

# Short options
yarn generate-route-constants -o ./src/constants -n routes.ts -i ./src/app
```

#### CLI Options
- `-o, --output <path>`: Output directory (default: `./src/constants`)
- `-n, --name <filename>`: Output filename (default: `routes.ts`)
- `-i, --input <path>`: App directory path (default: `./src/app`)
- `--constant-name <name>`: Constant name for routes object (default: `ROUTES`)
- `-c, --config <path>`: Configuration file path (optional)

### 2. Configuration File (Optional)

Create a `route-constants.config.js` file in your project root:

```javascript
module.exports = {
  outputDir: './src/constants',  // Output directory
  filename: 'routes.ts',         // Filename
  inputDir: './src/app',         // App directory path
  constantName: 'ROUTES'         // Constant name for routes object
};
```

**Note**: CLI options take precedence over configuration files.

## Type-Safe Routing Utilities

The package provides powerful utilities for type-safe dynamic route handling:

```typescript
import { ROUTES } from './constants/routes';
import { buildRoute, type PathParams } from 'next-routes-kit';

// Type-safe path generation for dynamic routes
const postPath = buildRoute(ROUTES.Posts.Detail, { id: '123' });
// Result: '/posts/123'

// Type checking for parameters
type PostParams = PathParams<typeof ROUTES.Posts.Detail>;
// Type: { id: string }

// Usage in components
function PostLink({ postId }: { postId: string }) {
  const href = buildRoute(ROUTES.Posts.Detail, { id: postId });
  return <Link href={href}>View Post</Link>;
}
```

### 3. Using Generated Constants

```typescript
import { ROUTES } from './constants/routes';

// Usage examples
console.log(ROUTES.Home); // '/'
console.log(ROUTES.User.Login); // '/user/login'
```

## Usage Examples

```bash
# Basic usage
yarn generate-route-constants

# Custom output path
yarn generate-route-constants -o ./lib/constants -n app-routes.ts

# Different app directory
yarn generate-route-constants -i ./app -o ./constants

# Custom constant name
yarn generate-route-constants --constant-name APP_ROUTES

# All options
yarn generate-route-constants \
  --input ./src/app \
  --output ./src/lib/constants \
  --name navigation.ts \
  --constant-name NAV_ROUTES
```

## Features

### ⚠️ Important: route.json Required

**Only pages with `route.json` files will be generated as route constants.**

### route.json Configuration

Create a `route.json` file in each page directory to configure routes:

```json
{
  "name": "Dashboard",           // Required: Route name
  "groupName": "Admin"          // Optional: Group name for grouping
}
```

### 🔄 Inheritance Feature

**Child directories automatically inherit `groupName` from parent directories.**

```
posts/route.json → { "name": "Posts", "groupName": "Posts" }
├── [id]/route.json → { "name": "Detail" }  // Inherits "Posts"
│   └── edit/route.json → { "name": "Edit" }  // Inherits "Posts"
```

**Inheritance Priority:**
1. Own `groupName` (highest priority)
2. Nearest parent's `groupName`
3. No grouping

## Examples

### Basic Routing
```
src/app/
├── page.tsx
├── route.json                 → { "name": "Home" } → { "Home": "/" }
├── about/
│   ├── page.tsx
│   └── route.json            → { "name": "About" } → { "About": "/about" }
```

### Grouping with Inheritance
```
src/app/
├── posts/
│   ├── page.tsx
│   ├── route.json            → { "name": "Posts", "groupName": "Posts" }
│   ├── [id]/
│   │   ├── page.tsx
│   │   ├── route.json        → { "name": "Detail" } // Inherits "Posts"
│   │   └── edit/
│   │       ├── page.tsx
│   │       └── route.json    → { "name": "Edit" } // Inherits "Posts"

Result:
{
  "Posts": {
    "Posts": "/posts",
    "Detail": "/posts/[id]",
    "Edit": "/posts/[id]/edit"
  }
}
```

### Dynamic Routes with Type Safety
```typescript
import { ROUTES } from './constants/routes';
import { buildRoute, type PathParams } from 'next-routes-kit';

// Get parameter types
type UserParams = PathParams<typeof ROUTES.User.Profile>;
// Type: { id: string }

// Build route with parameters
function UserProfile({ userId }: { userId: string }) {
  const href = buildRoute(ROUTES.User.Profile, { id: userId });
  return <Link href={href}>Profile</Link>;
}
```

## Advanced Features

### Monorepo Support
The package automatically detects monorepo structures:
- Current project's `src/app`
- Current project's `app`  
- Parent directories' `src/app` (up to 2 levels)

### Configuration Priority
1. **CLI options** (highest priority)
2. CLI `--config` specified configuration file
3. `route-constants.config.js`
4. `route-constants.config.ts`
5. Configuration extracted from `next.config.js`
6. **Default values** (lowest priority)

### Custom Constant Names
```bash
# Generate with custom constant name
yarn generate-route-constants --constant-name APP_ROUTES
```

```typescript
// Results in
export const APP_ROUTES = { ... } as const;
```

## API Reference

### CLI Options
- `-o, --output <path>`: Output directory (default: `./src/constants`)
- `-n, --name <filename>`: Output filename (default: `routes.ts`)
- `-i, --input <path>`: App directory path (default: `./src/app`)
- `--constant-name <n>`: Constant name for routes object (default: `ROUTES`)
- `-c, --config <path>`: Configuration file path (optional)

### Utils Export
```typescript
import { buildRoute, type PathParams } from 'next-routes-kit';

// buildRoute<T>(path: T, params: PathParams<T>): string
// PathParams<T>: Extract parameter types from route string
```

## Development

```bash
# Install dependencies
npm install

# Build
npm run build

# Local testing
npm link
cd /path/to/test/project
npm link next-routes-kit-constants
yarn generate-route-constants
```

## License

MIT