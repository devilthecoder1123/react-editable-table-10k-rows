import type { Employee } from '../domain/types/employee.types'
import { DATASET_SIZE } from '../domain/constants/columns.config'

const FIRST_NAMES = ['Alex', 'Jordan', 'Taylor', 'Morgan', 'Casey', 'Riley', 'Jamie', 'Quinn', 'Avery', 'Dakota']
const LAST_NAMES = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Wilson', 'Moore']
const DEPARTMENTS = ['Engineering', 'Design', 'Marketing', 'Sales', 'HR', 'Finance', 'Operations', 'Support']
const ROLES = ['Junior', 'Mid', 'Senior', 'Lead', 'Manager', 'Director']
const STATUSES: Employee['status'][] = ['active', 'inactive', 'on-leave']

const pick = <T,>(arr: readonly T[], seed: number): T => arr[seed % arr.length]

export function generateMockEmployees(count = DATASET_SIZE): Employee[] {
  const employees: Employee[] = []

  for (let i = 0; i < count; i++) {
    const first = pick(FIRST_NAMES, i * 3)
    const last = pick(LAST_NAMES, i * 7)
    const department = pick(DEPARTMENTS, i * 11)
    const role = pick(ROLES, i * 13)

    employees.push({
      id: `EMP-${String(i + 1).padStart(5, '0')}`,
      name: `${first} ${last}`,
      email: `${first.toLowerCase()}.${last.toLowerCase()}${i}@company.io`,
      department,
      role,
      salary: 45_000 + (i % 120) * 750,
      quantity: (i % 50) + 1,
      status: pick(STATUSES, i * 17),
      joinedAt: new Date(2018 + (i % 7), i % 12, (i % 28) + 1).toISOString().slice(0, 10),
    })
  }

  return employees
}
