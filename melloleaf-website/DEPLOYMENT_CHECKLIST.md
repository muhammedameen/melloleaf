# MelloLeaf Deployment Checklist

## Before deploying to Vercel

### Environment Variables (add in Vercel dashboard)
- [ ] RESEND_API_KEY - get from resend.com dashboard
- [ ] RESEND_AUDIENCE_ID - create an audience in Resend, copy the ID
- [ ] CONTACT_EMAIL=hello@melloleaf.in
- [ ] FROM_EMAIL=noreply@melloleaf.in
- [ ] NEXT_PUBLIC_SITE_URL=https://melloleaf.in

### Email Setup (resend.com)
- [ ] Sign up at resend.com
- [ ] Verify melloleaf.in domain in Resend
- [ ] Create newsletter audience, copy ID to RESEND_AUDIENCE_ID
- [ ] Test contact form end-to-end
- [ ] Test newsletter signup
- [ ] Test product launch notify signup

### Domain Setup (Vercel)
- [ ] Add melloleaf.in in Vercel project settings
- [ ] Add DNS records as shown by Vercel
- [ ] Verify SSL certificate is active

### Images (add to /public/images/ before launch)
- [ ] hero-product.png - product hero left image
- [ ] product.png - Meet Melly section image
- [ ] cta-product.png - Footer CTA section image
- [ ] melloleaf-logo.png - OG/structured data logo
- [ ] og-image.png - 1200×630 social sharing card
- [ ] blog/why-sleep-matters.jpg - blog hero image
- [ ] blog/sleep-hygiene-tips.jpg - blog hero image
- [ ] blog/melatonin-guide.jpg - blog hero image
- [ ] amazon.png, flipkart.png, blinkit.png, zepto.png, swiggy.png - platform logos (120×40 transparent PNG, from official brand kits)
- [ ] fssai-logo.png - from fssai.gov.in (120×40 transparent PNG)

### Final QA
- [ ] npm run build completes with zero errors
- [ ] All pages load at 200 status
- [ ] Contact form tested (real email received)
- [ ] Newsletter signup tested
- [ ] Product notify tested
- [ ] Mobile layout verified at 375px
- [ ] sitemap.xml accessible at /sitemap.xml
- [ ] robots.txt accessible at /robots.txt
