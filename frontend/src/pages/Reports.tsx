import { useEffect, useState } from 'react'
import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  Chip,
  Button,
} from '@mui/material'
import DownloadIcon from '@mui/icons-material/Download'
import { toast } from 'react-toastify'
import { format } from 'date-fns'
import api from '../api/axios'

export default function Reports() {
  const [reports, setReports] = useState([])

  useEffect(() => {
    fetchReports()
  }, [])

  const fetchReports = async () => {
    try {
      const response = await api.get('/reports')
      setReports(response.data)
    } catch (error) {
      toast.error('Failed to fetch reports')
    }
  }

  const getStatusColor = (status: string) => {
    const colors: any = {
      ready: 'success',
      generating: 'warning',
      failed: 'error',
    }
    return colors[status] || 'default'
  }

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
        <Typography variant="h4">Reports</Typography>
        <Button variant="contained">Generate Report</Button>
      </Box>

      <Grid container spacing={3}>
        {reports.map((report: any) => (
          <Grid item xs={12} md={6} lg={4} key={report.id}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  {report.title}
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                  Type: {report.type.replace('_', ' ').toUpperCase()}
                </Typography>
                <Typography variant="caption" color="text.secondary" display="block" sx={{ mb: 2 }}>
                  Generated: {report.generatedAt ? format(new Date(report.generatedAt), 'PPp') : 'N/A'}
                </Typography>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Chip
                    label={report.status.toUpperCase()}
                    color={getStatusColor(report.status)}
                    size="small"
                  />
                  {report.status === 'ready' && (
                    <Button size="small" startIcon={<DownloadIcon />}>
                      Download
                    </Button>
                  )}
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  )
}
