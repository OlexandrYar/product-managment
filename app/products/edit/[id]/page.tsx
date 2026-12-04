"use client"
export const dynamic = "force-dynamic";
import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Stack from "@mui/material/Stack";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";

type Product = {
  id: string;
  brand: string;
  model: string;
  price: number;
  description: string;
  image: string;
};

export default function EditProduct() {
  const router = useRouter();
  const { id } = useParams<{ id: string }>();

  const [brand, setBrand] = useState("");
  const [model, setModel] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [imageUrl, setImageUrl] = useState("");

  useEffect(() => {
    async function load() {
      const res = await fetch(`/api/getProduct?id=${id}`);
      if (!res.ok) return;
      const product: Product = await res.json();
      setBrand(product.brand);
      setModel(product.model);
      setDescription(product.description);
      setPrice(String(product.price));
      setImageUrl(product.image);
    }
    load();
  }, [id]);

  async function handleSubmit() {
    const params = new URLSearchParams({ id, brand, model, description, price, imageUrl });
    const res = await fetch(`/api/updateProduct?${params}`);

    if (res.ok) {
      router.push(`/products/info/${id}`);
    } else {
      console.log(res.status);
    }
  }

  return (
    <Container component="main" maxWidth="sm" sx={{ py: 4 }}>
      <Typography align="center" variant="h4" component="h1" gutterBottom>
        Edit {brand} {model}
      </Typography>
      <Stack spacing={2}>
        <TextField required variant="filled" label="Brand" value={brand} onChange={(e) => setBrand(e.target.value)} />
        <TextField required variant="filled" label="Model" value={model} onChange={(e) => setModel(e.target.value)} />
        <TextField required variant="filled" label="Description" multiline rows={4} value={description} onChange={(e) => setDescription(e.target.value)} />
        <TextField required variant="filled" label="Price" type="number" value={price} onChange={(e) => setPrice(e.target.value)} />
        <TextField required variant="filled" label="Image URL" value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} />
        <Button variant="contained" onClick={handleSubmit}>
          Save changes
        </Button>
      </Stack>
    </Container>
  );
}