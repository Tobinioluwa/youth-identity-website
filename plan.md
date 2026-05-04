# Logo Integration and Admin Access Confirmation

## 1. Logo Integration
- **Navbar**: Replace the separate icon and text with the wide "Website header (1).png" logo to ensure professional branding and consistency.
- **Footer**: Replace the separate icon and text with the wide "Website header (1).png" logo.
- **Admin Login**: Update the square/circular logo placeholder with the balanced "Official logo.png" for the login interface.
- **Accessibility**: Ensure all logo images have proper alt text: "The Nature-Nurture Initiative".

## 2. Admin Login Details
- **Current Setup**: The application uses Supabase Auth with a role-based check (`role === 'admin'`) in the `profiles` table.
- **Credentials**: No default credentials are pre-seeded in the database for security.
- **Instructions**: 
  1. Sign up a new user via the Supabase Auth Dashboard or a registration flow (if available).
  2. Manually change the `role` field to `'admin'` for that user in the `profiles` table using the Supabase SQL Editor or Table Editor.
  3. Use the registered email and password to log in at `/admin/login`.

## 3. Technical Implementation
- Update `src/components/layout/Navbar.tsx`
- Update `src/components/layout/Footer.tsx`
- Update `src/pages/admin/Login.tsx`
- Verify image rendering and responsive sizing.
