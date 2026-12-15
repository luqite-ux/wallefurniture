import Script from 'next/script'

interface TrackingScriptsProps {
  tenantId: string
  gtmId?: string | null
  metaPixelId?: string | null
}

export function TrackingScripts({ tenantId, gtmId, metaPixelId }: TrackingScriptsProps) {
  const cleanGtm = (gtmId || process.env.NEXT_PUBLIC_GTM_ID || '').trim()
  const cleanPixel = (metaPixelId || process.env.NEXT_PUBLIC_META_PIXEL_ID || '').trim()

  return (
    <>
      {/* Standard Huanqiu GA4 loader */}
      <Script
        src={`/api/public/analytics.js?tenantId=${encodeURIComponent(tenantId)}`}
        strategy="afterInteractive"
      />

      {/* Google Tag Manager (activated automatically when GTM ID is configured) */}
      {/^GTM-[A-Z0-9]+$/i.test(cleanGtm) && (
        <>
          <Script id="walle-gtm-init" strategy="afterInteractive">
            {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${cleanGtm}');`}
          </Script>
          <noscript>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${cleanGtm}`}
              height="0"
              width="0"
              style={{ display: 'none', visibility: 'hidden' }}
            />
          </noscript>
        </>
      )}

      {/* Meta Pixel (activated automatically when Pixel ID is configured) */}
      {/^\d{8,20}$/.test(cleanPixel) && (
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
      )}
    </>
  )
}
