import { create } from 'zustand'

export const useAuth = create((set) => ({
  isAuthenticated: true,
}))