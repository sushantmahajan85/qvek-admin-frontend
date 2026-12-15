import { describe, expect, it } from 'vitest';
import { collectAddVehicleErrors, formErrorsFromApiValidation } from './validation-errors';

describe('formErrorsFromApiValidation', () => {
  it('maps backend VALIDATION_ERROR to form fields', () => {
    const err = formErrorsFromApiValidation(
      'vehicleNo: Please enter valid Vehicle No.; iopId: Please enter valid IOP ID; chassisNo: String must contain at least 2 character(s)',
    );
    expect(err.vehicleNo).toBe('Vehicle number is invalid');
    expect(err.iopId).toBe('IOP Device ID is invalid');
    expect(err.chassis).toBe('Chassis No. is required');
  });
});

describe('collectAddVehicleErrors (Admin_Bug07)', () => {
  it('flags each invalid add-vehicle field', () => {
    const err = collectAddVehicleErrors({
      vehicleNo: '000000000000000000000000000000',
      iopId: 'sssssssssssssssssjjjjjjjjjjjjjj',
      chassis: '',
      motor: 'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
      controller: 'kkkkkkkkkkkkkkkkkkkkkkkkkkkkkkk',
      driver: '-----',
      battery: '-----',
    });
    expect(err.vehicleNo).toBe('Vehicle number is invalid');
    expect(err.iopId).toBe('IOP Device ID is invalid');
    expect(err.chassis).toBe('Chassis No. is required');
    expect(err.motor).toBe('Motor No. is invalid');
    expect(err.controller).toBe('Controller No. is invalid');
    expect(err.driver).toBe('Driver ID is invalid');
    expect(err.battery).toBe('Battery ID is invalid');
  });
});

describe('driver/battery ID format', () => {
  const valid = {
    vehicleNo: 'QVEK-001',
    iopId: '868720065959201',
    chassis: 'CH-10001',
    motor: 'MT-10001',
    controller: 'CT-10001',
    driver: 'D2736174',
    battery: 'B2637827',
  };

  it('accepts D/B prefix with 4–15 digits', () => {
    expect(collectAddVehicleErrors(valid)).toEqual({});
    expect(collectAddVehicleErrors({ ...valid, driver: 'D1234', battery: 'B123456789012345' })).toEqual({});
  });

  it('rejects legacy and malformed IDs', () => {
    expect(collectAddVehicleErrors({ ...valid, driver: 'DR-10001', battery: 'BAT-10001' })).toEqual({
      driver: 'Driver ID is invalid',
      battery: 'Battery ID is invalid',
    });
    expect(collectAddVehicleErrors({ ...valid, driver: 'B2736174', battery: 'D2637827' })).toEqual({
      driver: 'Driver ID is invalid',
      battery: 'Battery ID is invalid',
    });
    expect(collectAddVehicleErrors({ ...valid, driver: 'D273', battery: 'B1234567890123456' })).toEqual({
      driver: 'Driver ID is invalid',
      battery: 'Battery ID is invalid',
    });
  });
});
