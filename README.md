# Stencil Client Template

Mẫu khởi tạo ứng dụng Web Components hiện đại sử dụng **Stencil v4**, **TypeScript Strict**, **Tailwind CSS v4**, **Zod**, và bộ công cụ kiểm soát chất lượng mã nguồn chuẩn production.

## Công nghệ & Phiên bản đã cài đặt

| Nhóm       | Gói                                         | Phiên bản                     | Vai trò                                                      |
| ---------- | ------------------------------------------- | ----------------------------- | ------------------------------------------------------------ |
| Core       | `@stencil/core`                             | `4.45.6`                      | Trình biên dịch Web Components & JSX runtime                 |
| Ngôn ngữ   | `typescript`                                | `6.0.3`                       | Kiểm tra kiểu tĩnh nghiêm ngặt (`strict: true`)              |
| Styling    | `tailwindcss` / `@tailwindcss/cli`          | `4.3.5`                       | Tailwind CSS v4 (CSS-first, không dùng `tailwind.config.js`) |
| Utilities  | `clsx` / `tailwind-merge`                   | `2.1.1` / `3.7.3`             | Gộp class có điều kiện qua helper `cn()`                     |
| Icons      | `lucide-static`                             | `1.88.0`                      | Bộ icon SVG tĩnh kết hợp component `UiIcon`                  |
| Validation | `zod`                                       | `4.6.7`                       | Validate biến môi trường runtime & schema dữ liệu            |
| Lint       | `eslint` / `@stencil/eslint-plugin`         | `10.16.0` / `1.4.2`           | Flat config (`eslint.config.mjs`) cho TS & Stencil v4        |
| Format     | `prettier` / `prettier-plugin-tailwindcss`  | `3.10.2` / `0.8.1`            | Format code và tự động sắp xếp class Tailwind                |
| Git Hooks  | `husky` / `lint-staged` / `@commitlint/cli` | `9.1.7` / `17.7.0` / `21.3.0` | Chặn commit lỗi lint, format hoặc sai Conventional Commits   |

## Yêu cầu hệ thống

- **Node.js**: `>= 22` (xem `.nvmrc`)
- **npm**: `>= 10`
- **Git**: đã khởi tạo sẵn trong thư mục dự án để kích hoạt Husky hooks

## Bắt đầu nhanh (Quick Start)

```bash
# 1. Cài đặt dependencies
npm install

# 2. Tạo file .env từ mẫu (nếu chưa có)
cp .env.example .env

# 3. Khởi chạy dev server (mặc định http://localhost:5000)
npm run dev
```

Mở trình duyệt tại `http://localhost:5000` (server lắng nghe trên `0.0.0.0:5000`).
Để chạy thử trên cổng khác mà không sửa `.env`, truyền biến môi trường `PORT` (ví dụ `PORT=5004 npm run dev`, hoặc trên PowerShell: `$env:PORT=5004; npm.cmd run dev`).

## Biến môi trường (`.env`)

| Biến                | Giá trị mặc định            | Mô tả                                                                 |
| ------------------- | --------------------------- | --------------------------------------------------------------------- |
| `PORT`              | `5000`                      | Cổng chạy `dev` và `preview` (`process.env.PORT > .env PORT > 5000`)  |
| `VITE_APP_URL`      | `http://localhost:5000`     | URL gốc của ứng dụng, được validate bởi Zod trong `src/config/env.ts` |
| `VITE_API_BASE_URL` | `http://localhost:8000/api` | Endpoint API backend mặc định, được validate bởi Zod                  |

## Cấu trúc thư mục

```text
stencil_template/
├── .github/
│   └── pull_request_template.md
├── .husky/
│   ├── commit-msg
│   └── pre-commit
├── .vscode/
│   ├── extensions.json
│   └── settings.json
├── scripts/
│   ├── build.mjs
│   ├── dev.mjs
│   ├── env.mjs
│   └── preview.mjs
├── src/
│   ├── components/
│   │   ├── app-root/
│   │   │   └── app-root.tsx
│   │   └── ui/
│   │       ├── ui-badge.tsx
│   │       └── ui-icon.tsx
│   ├── config/
│   │   └── env.ts
│   ├── features/
│   │   └── example/
│   │       ├── api/task.api.ts
│   │       ├── components/example-task-panel.tsx
│   │       ├── schemas/task.schema.ts
│   │       ├── services/task.service.ts
│   │       └── types/task.types.ts
│   ├── pages/
│   │   └── home-page.tsx
│   ├── styles/
│   │   └── tailwind.css
│   ├── utils/
│   │   └── cn.ts
│   └── index.html
├── .env
├── .env.example
├── .gitignore
├── .nvmrc
├── .prettierignore
├── .prettierrc
├── AGENTS.md
├── CLAUDE.md
├── commitlint.config.mjs
├── eslint.config.mjs
├── package.json
├── stencil.config.ts
└── tsconfig.json
```

## Các lệnh npm chính

| Lệnh                 | Chức năng                                                              |
| -------------------- | ---------------------------------------------------------------------- |
| `npm run dev`        | Biên dịch Tailwind CSS v4 (watch) và khởi chạy Stencil dev server      |
| `npm run build`      | Build Tailwind CSS v4 (minify) và Stencil production bundle vào `www/` |
| `npm run preview`    | Phục vụ bản build tĩnh từ `www/` trên `0.0.0.0:$PORT`                  |
| `npm run type-check` | Chạy `tsc --noEmit` kiểm tra TypeScript Strict                         |
| `npm run lint`       | Chạy ESLint v10 với `@stencil/eslint-plugin` và `typescript-eslint`    |
| `npm run format`     | Format toàn bộ mã nguồn bằng Prettier + `prettier-plugin-tailwindcss`  |

## Quy ước Commit (Conventional Commits)

Mọi commit đều được kiểm tra tự động qua `commitlint` và `husky`:

- `feat: thêm bộ lọc trạng thái cho danh sách công việc`
- `fix: xử lý lỗi timeout khi gọi API fallback`
- `refactor: tách logic validate khỏi component`
- `docs: cập nhật hướng dẫn biến môi trường`
- `chore: nâng cấp phiên bản stencil và eslint`
