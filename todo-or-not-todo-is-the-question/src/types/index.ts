export interface Todo {
    id: number
    title: string
    description: string
    status: 'Pending' | 'Done'
    dateAdded: String
    dateCompleted: String
    isCustom: boolean
}

export interface User {
    id: number
    firstName: string
    middleName?: string
    lastName: string
    email: string
    username: string
}