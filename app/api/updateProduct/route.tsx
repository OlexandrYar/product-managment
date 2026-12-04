import { NextRequest, NextResponse } from "next/server";
import{db,authenticate} from "@/lib/database";
export async function GET(request:NextRequest){
    const {searchParams} = new URL(request.url);
    const id = searchParams.get("id")
    const brand = searchParams.get("brand");
    const model = searchParams.get("model");
    const price = searchParams.get("price");
    const description = searchParams.get("description");
    const imageUrl = searchParams.get("imageUrl")

    if(!id||!brand||!model||!price||!description||!imageUrl){
        return NextResponse.json(
            {error:"Some of the parrameters are missing"},
            {status:400}
        );
    }


    try{
        await authenticate();
        const product = await db.collection('products').update(id,{
            brand:brand,
            model:model,
            price:price,
            description:description,
            image:imageUrl
        });
        return NextResponse.json(
            product,
            {status:201}
        )

    }
    catch(error){
        console.error(error);
        return NextResponse.json(
            {error:"Failed to update product"},
            {status:500}
        );
    }
}