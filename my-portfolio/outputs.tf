output "portfolio_bucket_name" {
  description = "Name of the S3 bucket hosting the portfolio"
  value       = aws_s3_bucket.portfolio.bucket
}

output "cloudfront_distribution_id" {
  description = "ID of the CloudFront distribution"
  value       = aws_cloudfront_distribution.portfolio.id
}

output "cloudfront_domain_name" {
  description = "Public CloudFront domain name"
  value       = aws_cloudfront_distribution.portfolio.domain_name
}

output "portfolio_website_url" {
  description = "HTTPS URL of the portfolio website"
  value       = "https://${aws_cloudfront_distribution.portfolio.domain_name}"
}