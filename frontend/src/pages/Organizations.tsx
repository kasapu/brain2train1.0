import { useEffect, useState } from 'react'
import {
  Box,
  Typography,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Grid,
} from '@mui/material'
import { toast } from 'react-toastify'
import api from '../api/axios'

export default function Organizations() {
  const [organizations, setOrganizations] = useState([])
  const [open, setOpen] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    industry: '',
    website: '',
    employeeCount: '',
  })

  useEffect(() => {
    fetchOrganizations()
  }, [])

  const fetchOrganizations = async () => {
    try {
      const response = await api.get('/organizations')
      setOrganizations(response.data)
    } catch (error) {
      toast.error('Failed to fetch organizations')
    }
  }

  const handleSubmit = async () => {
    try {
      await api.post('/organizations', formData)
      toast.success('Organization created successfully')
      setOpen(false)
      setFormData({ name: '', industry: '', website: '', employeeCount: '' })
      fetchOrganizations()
    } catch (error) {
      toast.error('Failed to create organization')
    }
  }

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
        <Typography variant="h4">Organizations</Typography>
        <Button variant="contained" onClick={() => setOpen(true)}>
          Add Organization
        </Button>
      </Box>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Name</TableCell>
              <TableCell>Industry</TableCell>
              <TableCell>Website</TableCell>
              <TableCell>Employees</TableCell>
              <TableCell>Projects</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {organizations.map((org: any) => (
              <TableRow key={org.id}>
                <TableCell>{org.name}</TableCell>
                <TableCell>{org.industry || 'N/A'}</TableCell>
                <TableCell>{org.website || 'N/A'}</TableCell>
                <TableCell>{org.employeeCount || 'N/A'}</TableCell>
                <TableCell>{org.projects?.length || 0}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Dialog open={open} onClose={() => setOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Add New Organization</DialogTitle>
        <DialogContent>
          <Grid container spacing={2} sx={{ mt: 1 }}>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Organization Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Industry"
                value={formData.industry}
                onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Website"
                value={formData.website}
                onChange={(e) => setFormData({ ...formData, website: e.target.value })}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Employee Count"
                type="number"
                value={formData.employeeCount}
                onChange={(e) => setFormData({ ...formData, employeeCount: e.target.value })}
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>Cancel</Button>
          <Button onClick={handleSubmit} variant="contained">
            Create
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  )
}
