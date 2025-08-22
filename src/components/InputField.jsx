import { TextField as Input} from '@mui/material'
import React from 'react'

const InputField = (props) => {
    const {type,autoComplete,id,label,variant,value,onChange,name,inputStylesSx}=props;
  return (
 
    <Input type={type} autoComplete={autoComplete} id={id} label={label} variant={variant} value={value} onChange={onChange} name={name} sx={inputStylesSx}/>
    
  )
}

export default InputField