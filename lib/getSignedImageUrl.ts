import { GetObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { s3 } from "./s3";

export const getSignedImageUrl = async (key: string) => {
    try {
        console.log("Generating signed URL for:", key);
        console.log("Bucket:", process.env.S3_BUCKET);

        const url = await getSignedUrl(
            s3,
            new GetObjectCommand({
                Bucket: process.env.S3_BUCKET,
                Key: key,
            }),
            {
                expiresIn: 3600,
            }
        );

        console.log("Generated URL:", url);

        return url;
    } catch (error) {
        console.error("Signed URL generation failed:", error);
        throw error;
    }
};