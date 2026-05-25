import type { Employee, EmployeeDraft } from '../types/employee.types'

export type ValidationErrors = Partial<Record<keyof EmployeeDraft, string>>

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function validateEmployeeDraft(draft: EmployeeDraft): ValidationErrors {
  const errors: ValidationErrors = {}

  if (draft.name !== undefined && draft.name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters'
  }

  if (draft.email !== undefined && !EMAIL_REGEX.test(draft.email.trim())) {
    errors.email = 'Enter a valid email address'
  }

  if (draft.salary !== undefined && (Number.isNaN(draft.salary) || draft.salary < 0)) {
    errors.salary = 'Salary must be a positive number'
  }

  if (draft.quantity !== undefined && (Number.isNaN(draft.quantity) || draft.quantity < 0 || !Number.isInteger(draft.quantity))) {
    errors.quantity = 'Quantity must be a whole number ≥ 0'
  }

  if (draft.department !== undefined && draft.department.trim().length === 0) {
    errors.department = 'Department is required'
  }

  if (draft.role !== undefined && draft.role.trim().length === 0) {
    errors.role = 'Role is required'
  }

  return errors
}

export function hasValidationErrors(errors: ValidationErrors): boolean {
  return Object.keys(errors).length > 0
}

export function mergeEmployeeWithDraft(employee: Employee, draft: EmployeeDraft): Employee {
  return {
    ...employee,
    ...draft,
    name: draft.name?.trim() ?? employee.name,
    email: draft.email?.trim() ?? employee.email,
    department: draft.department?.trim() ?? employee.department,
    role: draft.role?.trim() ?? employee.role,
  }
}
