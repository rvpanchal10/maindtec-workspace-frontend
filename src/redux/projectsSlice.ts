import { createSlice } from '@reduxjs/toolkit'
import { mockProjects } from '@/libs/data/mockData'

const initialState = {
  projects: mockProjects,
}

export const projectsSlice = createSlice({
  name: 'projects',
  initialState,
  reducers: {
    setProjects: (state, action) => {
      state.projects = action.payload
    },
  },
})

export const { setProjects } = projectsSlice.actions
export default projectsSlice.reducer
