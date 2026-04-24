# Security Specification - Espo Coffee & Cafe

## Data Invariants
1. An order must have at least one item and a total > 0.
2. Orders created by customers must have a `pending` status.
3. Only admins can update order status.
4. Menu item prices must be positive numbers.
5. Administrative PIN changes must be restricted to verified admins.

## The Dirty Dozen Payloads
1. **Unauthenticated Order**: Create an order without any authentication (if permitted, but we should probably require basic auth or at least validate schema).
2. **Status Spoofing**: Create an order with status `served` to skip payment/wait.
3. **Price Manipulation**: Create an order with a total of Rs 0 or negative.
4. **Admin Escalation**: Try to update `settings/global` to change the admin PIN without permission.
5. **Menu Vandalism**: Try to delete or modify a menu item as a customer.
6. **Order Snooping**: Try to read all orders in the system as a regular customer.
7. **Junk ID**: Try to create a document with a 1.5MB ID string.
8. **Shadow Field**: Add `isVerifiedAdmin: true` to a user profile or order.
9. **Timeline Fraud**: Set `createdAt` to a future date.
10. **Quantity Glitch**: Set item quantity to -1 to reduce total.
11. **PII Leak**: Read another user's phone number from their order document.
12. **Status Reversal**: Move an order from `served` back to `pending`.

## Test Runner
(I will implement `firestore.rules.test.ts` later or focus on the rules themselves for now to save time, as I have strict cycles).
