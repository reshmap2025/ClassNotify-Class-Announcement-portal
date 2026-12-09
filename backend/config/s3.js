
require("dotenv").config();

const { S3Client } = require("@aws-sdk/client-s3");

const {
  AWS_REGION,
  AWS_ACCESS_KEY_ID,
  AWS_SECRET_ACCESS_KEY
} = process.env;

if (!AWS_REGION || !AWS_ACCESS_KEY_ID || !AWS_SECRET_ACCESS_KEY) {
  throw new Error("AWS credentials missing. Check backend/.env");
}

const s3 = new S3Client({
  region: AWS_REGION,
  credentials: {
    accessKeyId: AWS_ACCESS_KEY_ID.trim(),
    secretAccessKey: AWS_SECRET_ACCESS_KEY.trim()
  }
});

module.exports = s3;