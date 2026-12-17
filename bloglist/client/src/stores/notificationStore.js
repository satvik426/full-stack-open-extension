import { create } from 'zustand'

let timeoutId = null

const useNotificationStore = create((set) => ({
  notification: null,
  notify: (message, type = 'success') => {
    if (timeoutId) {
      clearTimeout(timeoutId)
    }
    set({ notification: { message, type } })
    timeoutId = setTimeout(() => {
      set({ notification: null })
      timeoutId = null
    }, 4000)
  },
}))

export default useNotificationStore
