import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
import Typography  from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Grid  from '@mui/material/Grid';
type Product ={
    id:string;
    brand:string;
    model:string;
    price:number;
    description:string;
}

export default async function AllProducts(){
    const res = await fetch("http://127.0.0.1:3000/api/getAll");
    const products : Product[] = await res.json();
    return(
        <Container component="main">
             <Typography variant='h3' component="h1" align='center'>List of all products available in the database</Typography>
             <Grid container spacing={3}sx={{justifyContent:"center"}}>
                {products.map((product)=>(
                    <Typography variant='h3'>{product.id}</Typography>
                ))}
             </Grid>
        </Container>
    );
}