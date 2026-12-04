"use client"
export const dynamic = "force-dynamic";
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
import Image from 'next/image';
import Typography  from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Grid  from '@mui/material/Grid';
import { Card, CardActions, CardContent, CardMedia,TextField } from '@mui/material';


export default  function AddLaptop() {
    const router = useRouter();

    const[brand,setBrand] = useState("");
    const[model,setModel] = useState("");
    const[description,setDescritpion] = useState("");
    const[price,setPrice] = useState("");
    const[imageUrl,setimageUrl] = useState("");

    async function handleSubmit(){
        const params = new URLSearchParams({brand,model,description,price,imageUrl});
        const res = await fetch(`/api/addProduct?${params}`);

        if (res.ok){
            router.push("/products")
        }
        else{
            console.log(res.status)
        }
    }

    return(
        <Container component="main">
            <Typography align='center' variant='h1'component="h2">Add a new product</Typography>
            <Stack spacing={2}>
                <TextField required variant="filled" label="Brand" value={brand} onChange={(e)=> setBrand(e.target.value)}/>
                <TextField required variant="filled" label="Model" value={model} onChange={(e)=> setModel(e.target.value)}/>
                <TextField required variant="filled" label="Description" value={description} onChange={(e)=> setDescritpion(e.target.value)}/>
                <TextField required variant="filled" label="Price" type="number" value={price} onChange={(e)=> setPrice(e.target.value)}/>
                <TextField required variant="filled" label="imageUrl" value={imageUrl} onChange={(e)=> setimageUrl(e.target.value)}/>
                <Button variant='contained' onClick={handleSubmit}>add laptop</Button>
            </Stack>
        </Container>
    );
}