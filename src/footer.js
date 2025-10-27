import React from 'react'
import {Box,Container,Typography,Link} from '@mui/material';
const Footer = () =>{
    return (
 <box component ="footer" sx={{
    backgroundColor :'#101010',
    color: '#fff',
    py:3,
    textAlign:'center',
 }}>
<Container maxWidth="lg">
    <Typography variant ='h4' gutterBottom>
        &copy;{new Date().getFullYear()} Movies App
    </Typography>
</Container>
 </box>
    )
}
export default Footer