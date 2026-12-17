import { useEffect } from 'react'
import {
  Link as MuiLink,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material'
import { Link } from 'react-router-dom'
import useUserStore from '../stores/userStore'

const UsersView = () => {
  const users = useUserStore((state) => state.users)
  const fetchUsers = useUserStore((state) => state.fetchUsers)

  useEffect(() => {
    fetchUsers()
  }, [fetchUsers])

  return (
    <Paper sx={{ mt: 3, p: 2 }}>
      <Typography variant="h5" component="h2" sx={{ mb: 2, px: 1 }}>
        Users
      </Typography>
      <TableContainer>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>User</TableCell>
              <TableCell>blogs created</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {users.map((u) => (
              <TableRow key={u.id}>
                <TableCell>
                  <MuiLink
                    component={Link}
                    to={`/users/${u.id}`}
                    underline="hover"
                  >
                    {u.name || u.username}
                  </MuiLink>
                </TableCell>
                <TableCell>{u.blogs ? u.blogs.length : 0}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Paper>
  )
}

export default UsersView
