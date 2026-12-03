## Projects (Public)


Base URL: `/api/v1/projects`

### `GET /api/v1/projects`

Returns **published only** (`isPublished: true`) projects, ordered for the Work page.

**Query parameters**

| Param      | Type   | Default | Rules                                                     |
|------------|--------|---------|-----------------------------------------------------------|
| `industry` | string | –       | One of `REAL_ESTATE, CAFE, CLOTHING, HEALTHCARE, CRM, ECOMMERCE, OTHER` |
| `featured` | string | –       | `true` or `false`                                          |
| `page`     | number | `1`     | Integer ≥ 1                                                |
| `limit`    | number | `9`     | Integer 1–24 (max enforced)                                |
| `sort`     | string | `order` | `order`, `-order`, `newest`, `oldest`, `title`             |

Unknown parameters are rejected (400).

**Success — 200**

```json
{
  "success": true,
  "message": "Projects retrieved successfully",
  "data": {
    "projects": [
      {
        "_id": "665f...",
        "title": "Ember Cafe Digital Experience",
        "slug": "ember-cafe-digital-experience",
        "industry": "CAFE",
        "summary": "Sample project (demo data) — ...",
        "coverImage": { "url": "https://...", "publicId": "seed/ember-cafe-cover" },
        "techStack": ["Next.js", "Tailwind CSS"],
        "featured": true,
        "year": "2024",
        "createdAt": "2025-01-01T00:00:00.000Z",
        "updatedAt": "2025-01-01T00:00:00.000Z"
      }
    ],
    "pagination": { "page": 1, "limit": 9, "total": 1, "totalPages": 1 }
  }
}