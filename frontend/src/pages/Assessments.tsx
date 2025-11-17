import { useEffect, useState } from 'react'
import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  Chip,
  LinearProgress,
} from '@mui/material'
import { toast } from 'react-toastify'
import api from '../api/axios'

export default function Assessments() {
  const [assessments, setAssessments] = useState([])

  useEffect(() => {
    fetchAssessments()
  }, [])

  const fetchAssessments = async () => {
    try {
      const response = await api.get('/assessments')
      setAssessments(response.data)
    } catch (error) {
      toast.error('Failed to fetch assessments')
    }
  }

  const getStatusColor = (status: string) => {
    const colors: any = {
      completed: 'success',
      in_progress: 'warning',
      not_started: 'default',
    }
    return colors[status] || 'default'
  }

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Assessments
      </Typography>

      <Grid container spacing={3} sx={{ mt: 2 }}>
        {assessments.map((assessment: any) => (
          <Grid item xs={12} md={6} lg={4} key={assessment.id}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  {assessment.name}
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                  Template: {assessment.template?.name || 'N/A'}
                </Typography>
                <Box sx={{ mb: 2 }}>
                  <Chip
                    label={assessment.status.replace('_', ' ').toUpperCase()}
                    color={getStatusColor(assessment.status)}
                    size="small"
                  />
                </Box>
                {assessment.score !== null && (
                  <Box>
                    <Typography variant="caption" color="text.secondary">
                      Score: {assessment.score}%
                    </Typography>
                    <LinearProgress
                      variant="determinate"
                      value={assessment.score}
                      sx={{ mt: 1 }}
                    />
                  </Box>
                )}
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  )
}
