import { Helmet } from 'react-helmet-async';

export const SEO = ({ title, description, keywords, image, url }) => {
  const siteTitle = 'AI Product Ecosystem';
  const fullTitle = title ? `${title} | ${siteTitle}` : siteTitle;
  const metaDescription = description || 'Learn end-to-end AI product development – from ideation to deployment and DevOps.';
  const metaKeywords = keywords || 'AI product development, MLOps, AI deployment, DevOps for AI';
  const metaImage = image || 'https://ai-ecosystem.com/og-image.jpg';
  const canonicalUrl = url || 'https://ai-ecosystem.com';

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={metaDescription} />
      <meta name="keywords" content={metaKeywords} />
      <link rel="canonical" href={canonicalUrl} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={metaDescription} />
      <meta property="og:image" content={metaImage} />
      <meta property="og:url" content={canonicalUrl} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={metaDescription} />
      <meta name="twitter:image" content={metaImage} />
    </Helmet>
  );
};