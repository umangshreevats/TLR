import { DeleteObjectCommand } from "@aws-sdk/client-s3";
import { s3 } from "@/lib/s3";

export async function deleteImage(key: string) {
    if (!key || !key.startsWith("reported-items/")) {
        throw new Error("Invalid image key");
    }

    await s3.send(
        new DeleteObjectCommand({
            Bucket: process.env.S3_BUCKET!,
            Key: key
        })
    );

    return true;
}