import { useState } from 'react'
import {
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  Divider,
  List,
  ListItem,
  ListItemText,
  Link as MuiLink,
  TextField,
  Typography,
} from '@mui/material'
import { useNavigate, useParams } from 'react-router-dom'
import useBlogStore from '../stores/blogStore'
import useNotificationStore from '../stores/notificationStore'
import useUserStore from '../stores/userStore'
import NotFound from './NotFound'

const BlogView = ({ blog: blogProp, user: userProp, onLike, onDelete }) => {
  const [comment, setComment] = useState('')
  const { id } = useParams()
  const navigate = useNavigate()

  const blogs = useBlogStore((state) => state.blogs)
  const initialized = useBlogStore((state) => state.initialized)
  const likeBlog = useBlogStore((state) => state.likeBlog)
  const deleteBlog = useBlogStore((state) => state.deleteBlog)
  const addComment = useBlogStore((state) => state.addComment)
  const storeUser = useUserStore((state) => state.user)
  const notify = useNotificationStore((state) => state.notify)

  const blog = blogProp ?? blogs.find((b) => b.id === id)
  const user = userProp !== undefined ? userProp : storeUser

  if (!blogProp && !initialized) {
    return null
  }

  if (!blog) {
    return <NotFound />
  }

  const addedBy = blog.user.name || blog.user.username

  const isCreator =
    Boolean(user) &&
    Boolean(blog.user) &&
    (blog.user.username === user.username || blog.user === user.username)

  const handleLike = async () => {
    if (onLike) {
      await onLike(blog)
      return
    }
    await likeBlog(blog)
  }

  const handleDelete = async () => {
    if (onDelete) {
      await onDelete(blog)
      return
    }
    if (!window.confirm(`Remove blog ${blog.title} by ${blog.author}?`)) {
      return
    }
    await deleteBlog(blog.id)
    notify(`Removed ${blog.title}`)
    navigate('/')
  }

  const handleCommentSubmit = async (event) => {
    event.preventDefault()
    if (!comment.trim()) {
      return
    }
    try {
      await addComment(blog.id, comment.trim())
      setComment('')
    } catch (error) {
      notify(error.response?.data?.error || 'failed to add comment', 'error')
    }
  }

  const comments = blog.comments || []

  return (
    <Card sx={{ mt: 3, maxWidth: 680 }}>
      <CardContent>
        <Typography variant="h5" gutterBottom>
          {blog.title} {blog.author ? `by ${blog.author}` : ''}
        </Typography>
        <Typography variant="body1" sx={{ mb: 1 }}>
          <MuiLink href={blog.url} target="_blank" rel="noreferrer">
            {blog.url}
          </MuiLink>
        </Typography>
        <Typography variant="body1" sx={{ mb: 1 }}>
          {blog.likes} likes
        </Typography>
        <Typography variant="body2" color="text.secondary">
          added by {addedBy}
        </Typography>
      </CardContent>
      <CardActions sx={{ px: 2, pb: 2 }}>
        {user && (
          <Button variant="contained" size="small" onClick={handleLike}>
            like
          </Button>
        )}
        {isCreator && (
          <Button
            variant="outlined"
            color="error"
            size="small"
            onClick={handleDelete}
          >
            remove
          </Button>
        )}
      </CardActions>
      <Divider />
      <CardContent>
        <Typography variant="h6" gutterBottom>
          comments
        </Typography>
        <Box
          component="form"
          onSubmit={handleCommentSubmit}
          sx={{ display: 'flex', gap: 1, alignItems: 'center', mb: 2 }}
        >
          <TextField
            label="comment"
            size="small"
            value={comment}
            onChange={({ target }) => setComment(target.value)}
            fullWidth
          />
          <Button
            type="submit"
            variant="contained"
            sx={{ whiteSpace: 'nowrap' }}
          >
            add comment
          </Button>
        </Box>
        {comments.length === 0 ? (
          <Typography variant="body2" color="text.secondary">
            No comments yet.
          </Typography>
        ) : (
          <List dense>
            {comments.map((text, index) => (
              <ListItem key={`${index}-${text}`} divider>
                <ListItemText primary={text} />
              </ListItem>
            ))}
          </List>
        )}
      </CardContent>
    </Card>
  )
}

export default BlogView
