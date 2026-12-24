import Script from 'next/script'

interface TrackingScriptsProps {
  tenantId: string
  ga4Id?: string | null
  gtmId?: string | null
  secondaryGtmId?: string | null
  metaPixelId?: string | null
}

export function TrackingScripts({
  tenantId,
  ga4Id,
  gtmId,
  secondaryGtmId,
  metaPixelId,
}: TrackingScriptsProps) {
  const cleanGa4 = (ga4Id || process.env.NEXT_PUBLIC_GA4_ID || '').trim().toUpperCase()
  const gtmIds = [...new Set([
    (gtmId || process.env.NEXT_PUBLIC_GTM_ID || '').trim().toUpperCase(),
    (secondaryGtmId || '').trim().toUpperCase(),
  ].filter((id) => /^GTM-[A-Z0-9]+$/.test(id)))]
  const cleanPixel = (metaPixelId || process.env.NEXT_PUBLIC_META_PIXEL_ID || '').trim()

  return (
    <>
      {/* Standard Huanqiu shared analytics loader */}
      <Script
        src={`/api/public/analytics.js?tenantId=${encodeURIComponent(tenantId)}`}
        strategy="afterInteractive"
      />

      {/* Customer own GA4 Measurement ID */}
      {/^G-[A-Z0-9]+$/.test(cleanGa4) && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(cleanGa4)}`}
            strategy="afterInteractive"
          />
          <Script id="walle-ga4-init" strategy="afterInteractive">
            {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.gtag = window.gtag || gtag;
gtag('js', new Date());
gtag('config', '${cleanGa4}');`}
          </Script>
        </>
      )}

      {/* Google Tag Manager containers */}
      {gtmIds.map((id, idx) => (
        <span key={id}>
          <Script id={`walle-gtm-init-${idx}`} strategy="afterInteractive">
            {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${id}');`}
          </Script>
          <noscript>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${id}`}
              height="0"
              width="0"
              style={{ display: 'none', visibility: 'hidden' }}
            />
          </noscript>
        </span>
      ))}

      {/* Meta Pixel */}
      {/^\d{8,20}$/.test(cleanPixel) && (
        <>
          <Script id="walle-meta-pixel" strategy="afterInteractive">
            {`!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '${cleanPixel}');
fbq('track', 'PageView');`}
          </Script>
          <noscript>
            <img
              height="1"
              width="1"
              style={{ display: 'none' }}
              src={`https://www.facebook.com/tr?id=${cleanPixel}&ev=PageView&noscript=1`}
              alt="Meta Pixel"
            />
          </noscript>
        </>
      )}
    </>
  )
}
