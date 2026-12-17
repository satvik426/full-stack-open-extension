import { useState } from 'react'
import { Box, Button, Paper, TextField, Typography } from '@mui/material'
import { useNavigate } from 'react-router-dom'
import useBlogStore from '../stores/blogStore'
import useNotificationStore from '../stores/notificationStore'

const BlogForm = ({ createBlog: createBlogProp }) => {
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [url, setUrl] = useState('')
  const createBlog = useBlogStore((state) => state.createBlog)
  const notify = useNotificationStore((state) => state.notify)
  const navigate = useNavigate()

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (createBlogProp) {
      const ok = await createBlogProp({ title, author, url })
      if (ok !== false) {
        setTitle('')
        setAuthor('')
        setUrl('')
      }
      return
    }

    try {
      const created = await createBlog({ title, author, url })
      notify(`a new blog ${created.title} by ${created.author} added`)
      setTitle('')
      setAuthor('')
      setUrl('')
      navigate('/')
    } catch (error) {
      notify(error.response?.data?.error || 'failed to create blog', 'error')
    }
  }

  return (
    <Paper sx={{ p: 3, maxWidth: 520, mt: 3 }}>
      <Typography variant="h5" gutterBottom>
        Create new blog
      </Typography>
      <Box
        component="form"
        onSubmit={handleSubmit}
        sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}
      >
        <TextField
          label="title"
          value={title}
          onChange={({ target }) => setTitle(target.value)}
          placeholder="write blog title here"
          required
          fullWidth
        />
        <TextField
          label="author"
          value={author}
          onChange={({ target }) => setAuthor(target.value)}
          placeholder="write blog author here"
          fullWidth
        />
        <TextField
          label="url"
          value={url}
          onChange={({ target }) => setUrl(target.value)}
          placeholder="write blog url here"
          required
          fullWidth
        />
        <Button type="submit" variant="contained">
          create
        </Button>
      </Box>
    </Paper>
  )
}

export default BlogForm
