# Security Specification - Sickle Cell Warrior Hub

## Data Invariants
1. A story must have an authorId matching the authenticated user.
2. A wellness log or reminder must always belong to the user who created it.
3. Users cannot change their own role to 'admin' unless they are already an admin.
4. Blog posts are typically managed by admins.

## The Dirty Dozen Payloads
1. **Identity Spoofing**: Attempting to create a story with another user's `authorId`.
2. **Role Escalation**: Attempting to set `role: 'admin'` during registration or update.
3. **Orphaned Story**: Creating a story without a valid `authorId`.
4. **Private Access Breach**: Attempting to read another user's `wellnessLog`.
5. **Unauthorized Blog Edit**: Non-admin attempting to update a `blogPost`.
6. **Integrity Violation**: Setting a negative `likes` count on a story.
7. **Resource Poisoning**: Document with 1MB string in `displayName`.
8. **State Skip**: Manually incrementing `repliesCount` on a `communityPost` without actually posting a reply (handled by client logic but rules should ideally prevent direct writes if possible, though rules can't count docs).
9. **Shadow Field**: Adding `isVerified: true` to a user profile.
10. **Timeline Tamper**: Setting `createdAt` to a future date instead of `request.time`.
11. **ID Injection**: Using a long, malicious string as a document ID.
12. **Anonymous Write**: Attempting to write to protected collections without authentication.

## Test Runner (Conceptual)
The `firestore.rules.test.ts` would verify that these payloads are rejected with `permission-denied`.
