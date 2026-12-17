import { create } from 'zustand'
import blogService from '../services/blogs'
import loginService from '../services/login'
import { getUser, removeUser, saveUser } from '../services/persistentUser'
import usersService from '../services/users'

const useUserStore = create((set) => ({
  user: null,
  users: [],
  usersLoaded: false,
  initUser: () => {
    const savedUser = getUser()
    if (savedUser) {
      blogService.setToken(savedUser.token)
      set({ user: savedUser })
    }
  },
  login: async (credentials) => {
    const loggedInUser = await loginService.login(credentials)
    saveUser(loggedInUser)
    blogService.setToken(loggedInUser.token)
    set({ user: loggedInUser })
    return loggedInUser
  },
  logout: () => {
    removeUser()
    blogService.setToken(null)
    set({ user: null })
  },
  fetchUsers: async () => {
    const users = await usersService.getAll()
    set({ users, usersLoaded: true })
  },
}))

export default useUserStore
