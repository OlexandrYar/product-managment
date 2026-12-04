import { NextRequest, NextResponse } from "next/server";
import{db,authenticate} from "@/lib/database"
export async function GET(request:NextRequest){
    const id = request.nextUrl.searchParams.get("id");
    if(!id){
        return NextResponse.json(
            {error:"Id is required"},
            {status:400}
        );
    }
    try{
        await authenticate();
        const product = await db.collection('products').getOne(id!);
        return NextResponse.json(
            product,
            {status:200}
        )
           
    }
    catch(error){
        console.error(error);
        return NextResponse.json(
            {error:"Failed to retrieve product"},
            {status:404}
        );
    }
}