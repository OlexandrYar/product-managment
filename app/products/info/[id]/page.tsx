import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
import Image from 'next/image';
import Typography  from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Grid  from '@mui/material/Grid';
import { Card, CardActions, CardContent, CardMedia } from '@mui/material';
type Product ={
    id:string;
    brand:string;
    model:string;
    price:number;
    description:string;
    image:string;
}

export default async function SingleProduct({params}:{params: Promise<{id:string}>}) {
    const {id} = await params;
    const res = await fetch(`http://127.0.0.1:3000/api/getProduct?id=${id}`);
    const product:Product = await res.json();
    return(
        <Container component="main">
            <Typography align='center' variant='h1'component="h2">About this product</Typography>
            <Grid container spacing={4} sx={{alignItems:"center",justifyContent:"center"}}>
                <Grid size={{xs:12,md:6}}>
                    <Image src={product.image} alt={`${product.brand} ${product.model}`} width={600} height={400} style={{width: "100%", height: "auto", objectFit: "contain" }}/>
                </Grid>
                <Grid size={{xs:12,md:6}}>
                    <Typography component="h1" variant='h3'>Brand: {product.brand}</Typography>
                    <Typography component="h1" variant='h3'>Model: {product.model}</Typography>
                    <Typography component="h2" variant='h4'>Description: {product.description}</Typography>
                    <Typography component="h2" variant='h4'>Price: €{product.price}</Typography>
                </Grid>
            </Grid>
        </Container>
    );
}