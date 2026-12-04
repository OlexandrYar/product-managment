import { NextRequest, NextResponse } from "next/server";
import{db,authenticate} from "@/lib/database"
export async function GET(request:NextRequest){
    try{
        await authenticate();
        const products = await db.collection('products').getFullList();
        return NextResponse.json(
            products,
            {status:200}
        )

    }
    catch(error){
        console.error(error);
        return NextResponse.json(
            {error:"Failed to retrieve products"},
            {status:500}
        );
    }
}