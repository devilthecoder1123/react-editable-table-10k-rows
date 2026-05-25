export type Employee = {
  id: string
  name: string
  email: string
  department: string
  role: string
  salary: number
  quantity: number
  status: 'active' | 'inactive' | 'on-leave'
  joinedAt: string
}

export type EmployeeField = keyof Employee

export type EmployeeDraft = Partial<Pick<Employee, 'name' | 'email' | 'department' | 'role' | 'salary' | 'quantity' | 'status'>>
