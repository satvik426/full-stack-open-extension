import { create } from 'zustand'
import blogService from '../services/blogs'

const useBlogStore = create((set) => ({
  blogs: [],
  initialized: false,
  fetchBlogs: async () => {
    const blogs = await blogService.getAll()
    set({ blogs, initialized: true })
  },
  createBlog: async (newBlog) => {
    const created = await blogService.create(newBlog)
    set((state) => ({ blogs: state.blogs.concat(created) }))
    return created
  },
  likeBlog: async (blog) => {
    const updatedPayload = {
      user: blog.user?.id || blog.user,
      likes: blog.likes + 1,
      author: blog.author,
      title: blog.title,
      url: blog.url,
    }
    const returned = await blogService.update(blog.id, updatedPayload)
    set((state) => ({
      blogs: state.blogs.map((b) => (b.id === blog.id ? returned : b)),
    }))
    return returned
  },
  deleteBlog: async (id) => {
    await blogService.remove(id)
    set((state) => ({
      blogs: state.blogs.filter((b) => b.id !== id),
    }))
  },
  addComment: async (id, comment) => {
    const updated = await blogService.addComment(id, comment)
    set((state) => ({
      blogs: state.blogs.map((b) => (b.id === id ? updated : b)),
    }))
    return updated
  },
}))

export default useBlogStore
