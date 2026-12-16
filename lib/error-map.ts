import type { ErrorCode } from './constants';

// Backend `code` → admin-facing toast text. Never branch on HTTP status alone.
// Unknown codes fall back to a generic message (still showing the code for triage).
const MAP: Partial<Record<ErrorCode, string>> = {
  APPROVAL_REQUIRES_PAID_TOKEN: 'No deposit on file — collect it offline or wait for the rider’s in-app payment before approving.',
  VEHICLE_ALREADY_ASSIGNED: 'This rider already holds a vehicle.',
  VEHICLE_TAKEN: 'This vehicle is already assigned to someone else.',
  RIDER_NOT_ACTIVE: 'Only Active riders can hold a vehicle.',
  RIDER_BLACKLISTED: 'Blacklisted — needs a director override to proceed.',
  RIDER_EXISTS: 'This number is already registered.',
  FIRST_RECHARGE_REQUIRED: 'Assign only after the rider completes the first recharge or activates the free week.',
  NO_ACTIVE_ASSIGNMENT: 'This rider holds no vehicle to replace.',
  VEHICLE_EXISTS: 'That vehicle number, IOP id or chassis number is already taken.',
  VEHICLE_IN_USE: 'End the active assignment (return the scooter) before deleting this vehicle.',
  DUPLICATE_IN_FILE: 'The same vehicle or IOP ID appears more than once in this file.',
  VEHICLE_NOT_FOUND: 'Vehicle not found.',
  RIDER_NOT_FOUND: 'Rider not found.',
  EXPENSE_TARGET_REQUIRED: 'Link the expense to a rider or a vehicle.',
  EXPENSE_RIDER_REQUIRED: 'Link the expense to a rider when the rider or their deposit pays.',
  DEPOSIT_NOT_AVAILABLE: 'No security deposit is held for this rider.',
  DEPOSIT_INSUFFICIENT: 'The expense is larger than the remaining security deposit.',
  DEPOSIT_FULLY_USED: 'The security deposit was fully used by expenses — nothing left to refund.',
  INVALID_FILE: 'That file type is not accepted.',
  INVALID_CREDENTIALS: 'Invalid username or password.',
  ACCOUNT_LOCKED: 'Locked after too many attempts — try again in 15 minutes.',
  UNAUTHENTICATED: 'Session expired — please log in again.',
  FORBIDDEN: 'You do not have permission for that action.',
  IOP_UNREACHABLE: 'Tracker relay unreachable — vehicle state unchanged. Retry in a minute.',
  NO_TRACKER: 'This vehicle has no tracker bound.',
  INVALID_ZONES: 'Disarm radius must exceed warning radius.',
  INVALID_PRICING: 'Daily price must be greater than 0.',
  INVALID_DEPOSIT_PLANS: 'Daily price must be greater than 0.',
  BAD_RANGE: 'Invalid date window.',
  RANGE_TOO_WIDE: 'Date window too wide (max 31 days).',
  NO_CHANGES: 'No changes to save.',
  INVALID_PHONE: 'Please enter a valid 10-digit mobile number.',
  PAYMENT_NOT_FOUND: 'Payment not found.',
  PAYMENT_NOT_CONFIGURED: 'Razorpay keys missing — set RAZORPAY_KEY_ID/SECRET on the backend.',
  DEPOSIT_ALREADY_PAID: 'A security deposit is already on record — no second deposit is created.',
  PAYMENT_GATEWAY_ERROR: 'Razorpay did not respond — check keys and retry.',
  DEPOSIT_NOT_REFUNDED: 'Refund the security deposit before purging this account.',
  DEPOSIT_ALREADY_REFUNDED: 'Deposit already refunded or settled.',
  NO_DEPOSIT: 'No deposit on record for this rider.',
  ACCOUNT_DELETION_PENDING: 'Account deletion pending — the rider cannot log in.',
  ACCOUNT_ALREADY_DELETED: 'This account has already been deleted.',
  NO_DELETION_REQUEST: 'No deletion request on file.',
  DELETE_BLOCKED_ACTIVE_RENTAL: 'Vehicle still assigned — return it first.',
  DELETE_BLOCKED_RECOVERY: 'Recovery or blacklist case must be closed first.',
  THROTTLER: 'Too many requests — please wait a moment and retry.',
  INTERNAL_ERROR: 'Something went wrong. Note the code and retry.',
};

export function errorText(code: string | undefined, fallback = 'Request failed'): string {
  if (!code) return fallback;
  const hit = (MAP as Record<string, string>)[code];
  return hit ? `${hit} (${code})` : `${fallback} (${code})`;
}
