# Security Specification

## Data Invariants
- A blog post must have an author and be in either 'draft' or 'published' status.
- Only published posts are visible to the public.
- Portfolio projects are public but only editable by admins.
- Inquiries can be created by anyone but only read/managed by admins.
- Admnis must be listed in the `/admins` collection and have a verified email.

## The Dirty Dozen Payloads (Rejection Targets)
1. Creating a post without being an admin.
2. Creating a post with a future `createdAt` timestamp.
3. Updating a post's `createdAt` timestamp.
4. Setting a post status to something other than 'draft' or 'published'.
5. Reading a 'draft' post as a non-admin.
6. Creating an inquiry with a status other than 'new'.
7. Updating an inquiry from a non-admin account.
8. Deleting a project by a non-admin.
9. Injecting a massive string (1MB) into the `title` field.
10. Spoofing `authorUid` in a post.
11. Creating a project with more than 20 tags.
12. Accessing `/admins` collection content as an unauthenticated user.

## Verification
Rules have been drafted to enforce these invariants using type checks, size limits, and role-based access control via the `/admins` collection.
