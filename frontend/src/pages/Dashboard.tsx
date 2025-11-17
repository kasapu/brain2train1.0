import { useEffect, useState } from 'react'
import {
  Grid,
  Paper,
  Typography,
  Box,
  Card,
  CardContent,
} from '@mui/material'
import BusinessIcon from '@mui/icons-material/Business'
import FolderIcon from '@mui/icons-material/Folder'
import AssessmentIcon from '@mui/icons-material/Assessment'
import PeopleIcon from '@mui/icons-material/People'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import api from '../api/axios'

interface DashboardStats {
  totalOrganizations: number
  totalProjects: number
  totalAssessments: number
  totalUsers: number
  activeProjects: number
  completedAssessments: number
}

export default function Dashboard() {
  const [stats, setStats] = useState<DashboardStats | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchDashboardData()
  }, [])

  const fetchDashboardData = async () => {
    try {
      const response = await api.get('/dashboard/overview')
      setStats(response.data)
    } catch (error) {
      console.error('Error fetching dashboard data:', error)
    } finally {
      setLoading(false)
    }
  }

  const statCards = [
    { title: 'Organizations', value: stats?.totalOrganizations || 0, icon: <BusinessIcon sx={{ fontSize: 40 }} />, color: '#1976d2' },
    { title: 'Projects', value: stats?.totalProjects || 0, icon: <FolderIcon sx={{ fontSize: 40 }} />, color: '#2e7d32' },
    { title: 'Assessments', value: stats?.totalAssessments || 0, icon: <AssessmentIcon sx={{ fontSize: 40 }} />, color: '#ed6c02' },
    { title: 'Users', value: stats?.totalUsers || 0, icon: <PeopleIcon sx={{ fontSize: 40 }} />, color: '#9c27b0' },
  ]

  const chartData = [
    { name: 'Active Projects', value: stats?.activeProjects || 0 },
    { name: 'Total Projects', value: stats?.totalProjects || 0 },
    { name: 'Completed Assessments', value: stats?.completedAssessments || 0 },
    { name: 'Total Assessments', value: stats?.totalAssessments || 0 },
  ]

  if (loading) {
    return <Typography>Loading dashboard...</Typography>
  }

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Dashboard
      </Typography>

      <Grid container spacing={3} sx={{ mt: 2 }}>
        {statCards.map((card, index) => (
          <Grid item xs={12} sm={6} md={3} key={index}>
            <Card sx={{ backgroundColor: card.color, color: 'white' }}>
              <CardContent>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Box>
                    <Typography variant="h6">{card.title}</Typography>
                    <Typography variant="h3">{card.value}</Typography>
                  </Box>
                  {card.icon}
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Grid container spacing={3} sx={{ mt: 2 }}>
        <Grid item xs={12} md={8}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Overview Statistics
            </Typography>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="value" fill="#1976d2" />
              </BarChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>

        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Quick Stats
            </Typography>
            <Box sx={{ mt: 2 }}>
              <Typography variant="body2" color="text.secondary">
                Active Projects: <strong>{stats?.activeProjects}</strong>
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                Completed Assessments: <strong>{stats?.completedAssessments}</strong>
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                Total Organizations: <strong>{stats?.totalOrganizations}</strong>
              </Typography>
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  )
}
