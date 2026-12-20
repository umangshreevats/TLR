import { PutObjectCommand } from "@aws-sdk/client-s3";
import { s3 } from "@/lib/s3";
import { randomUUID } from "crypto";

const allowedTypes = [
    "image/jpeg",
    "image/png",
    "image/webp"
];

export async function uploadImage(file: File) {

    if (!allowedTypes.includes(file.type)) {
        throw new Error("Unsupported image format");
    }

    if (file.size > 5 * 1024 * 1024) {
        throw new Error("Image size must be below 5MB");
    }

    const extension = file.type.split("/")[1];

    const key = `reported-items/${randomUUID()}.${extension}`;

    const buffer = Buffer.from(await file.arrayBuffer());

    await s3.send(
        new PutObjectCommand({
            Bucket: process.env.S3_BUCKET!,
            Key: key,
            Body: buffer,
            ContentType: file.type
        })
    );

    return key;
}