import React from 'react'
import {Button as MuiButton} from '@mui/material'
const Button = ({type='',text=''}) => {
  return (
    <MuiButton variant="contained" type={type}>{text}</MuiButton>
  )
}

export default Button