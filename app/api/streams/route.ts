import { prisma } from "@/lib/db";
import { YT_REGEX } from "@/lib/regex";
import { CreateStreamSchema } from "@/lib/zod";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest){
    const res = CreateStreamSchema.safeParse(await req.json());
    if(res.error){
        return NextResponse.json({
            message: "error while adding a stream"
        })
    }
    const data = res.data
    const isyt = YT_REGEX.test(data.url)
    if(!isyt){
        return NextResponse.json({
            message: "wrong url"
        })
    }
    const extractedId = data.url.split("?v=")[1]
    await prisma.stream.create({
        data: {
            userId: data.creatorId,
            url: data.url,
            extractedId,
            type: "Youtube"
        }
    })

}