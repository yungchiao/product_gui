import os
S3_ACCESS_KEY = os.environ.get('S3_ACCESS_KEY')
S3_SECRET_KEY = os.environ.get('S3_SECRET_KEY')

# logger 
import logging
logger = logging.getLogger(__name__)

class UserContentController:
    """controller for user content management. upload and generate shared download url etc."""

    def __init__(self, default_bucket_name):
        self.bucket_name = default_bucket_name

    
    def upload_file(self, file, file_name, bucket_name=None):
        """upload a file-like object to s3 bucket"""
        s3_client = self.get_s3_client()
        try:
            if bucket_name is None:
                bucket_name = self.bucket_name
            s3_client.upload_fileobj(file, bucket_name, file_name)
        except Exception as e:
            logger.error(e)
            return False
        return True
    
    def generate_download_url(self, file_name, bucket_name=None, expires_in=3600):
        """generate a download url for a file in s3 bucket"""
        s3_client = self.get_s3_client()
        try:
            if bucket_name is None:
                bucket_name = self.bucket_name
            url = s3_client.generate_presigned_url(
                'get_object',
                Params={
                    'Bucket': bucket_name,
                    'Key': file_name
                },
                ExpiresIn=expires_in
            )
        except Exception as e:
            logger.error(e)
            return None
        return url

    def get_s3_client(self):
        """private. get a s3 client according to env variables"""
        import boto3
        s3_client = boto3.client(
            's3',
            aws_access_key_id=S3_ACCESS_KEY,
            aws_secret_access_key=S3_SECRET_KEY
        )
        return s3_client

    @classmethod
    def get_default(cls, bucket_name):
        """get the default instance of UserContentController"""
        if bucket_name is None:
            raise Exception("bucket_name is not set")
        return cls(default_bucket_name=bucket_name)