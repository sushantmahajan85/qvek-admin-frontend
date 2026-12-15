import { describe, expect, it } from 'vitest';
import {
  batteryIdError,
  driverIdError,
  isBatteryId,
  isDriverId,
  isIopId,
  isVehicleIdentifier,
  sanitizeIopIdInput,
  sanitizeVehicleIdentifierInput,
  vehicleIdentifierError,
} from './identifiers';

describe('vehicle identifiers', () => {
  it('rejects special-character-only values (Admin_Bug06)', () => {
    expect(isVehicleIdentifier('???????')).toBe(false);
    expect(isVehicleIdentifier('---------------------')).toBe(false);
    expect(sanitizeVehicleIdentifierInput('???????')).toBe('');
    expect(sanitizeVehicleIdentifierInput('---------------------')).toBe('---------------------');
    expect(vehicleIdentifierError('---------------------', 1, false)).toBeTruthy();
    expect(isIopId('********************')).toBe(false);
    expect(sanitizeIopIdInput('********************')).toBe('');
  });

  it('validates driver and battery ids as prefix + 4–15 digits', () => {
    expect(isDriverId('D2736174')).toBe(true);
    expect(isBatteryId('B2637827')).toBe(true);
    expect(isDriverId('DR-10001')).toBe(false);
    expect(isBatteryId('BAT-10001')).toBe(false);
    expect(isDriverId('B2736174')).toBe(false);
    expect(isBatteryId('D2637827')).toBe(false);
    expect(isDriverId('D273')).toBe(false);
    expect(isBatteryId('B1234')).toBe(true);
    expect(isDriverId('D123456789012345')).toBe(true);
    expect(isBatteryId('B1234567890123456')).toBe(false);
    expect(isDriverId('d2736174')).toBe(false);
    expect(driverIdError('D2736174')).toBeNull();
    expect(batteryIdError('B2637827')).toBeNull();
    expect(driverIdError('DR-1')).toBeTruthy();
    expect(batteryIdError('BAT-1')).toBeTruthy();
  });

  it('accepts fleet ids', () => {
    expect(isVehicleIdentifier('QVEK-003')).toBe(true);
    expect(isIopId('868720065959201')).toBe(true);
    expect(isIopId('356218606624383')).toBe(true);
    expect(isIopId('IOP-10001')).toBe(false);
    expect(isIopId('86872006595920')).toBe(false);
  });
});