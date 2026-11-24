import re

text = """
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=5.0" />
  <title>IceyMods - Best Apps &amp; Games Download Hub</title>
  <meta name="description" content="Explore and download verified mobile apps, game mods, emulators, and utilities on IceyMods. Safe packages, zero jailbreak, and daily tested releases." />
  <link rel="canonical" href="https://iceymods.org/" />
  <link rel="icon" type="image/x-icon" href="favicon.ico" />
  <meta property="og:title" content="IceyMods - Best Apps &amp; Games Download Hub" />
  <meta property="og:description" content="Explore and download verified mobile apps, game mods, emulators, and utilities on IceyMods. Safe packages, zero jailbreak, and daily tested releases." />
  <meta property="og:url" content="https://iceymods.org/" />
  <meta property="og:site_name" content="IceyMods" />
  <meta name="twitter:card" content="summary_large_image" />

  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": "https://iceymods.org/#website",
        "name": "IceyMods",
        "url": "https://iceymods.org/",
        "description": "Explore and download verified mobile apps, game mods, emulators, and utilities on IceyMods. Safe packages, zero jailbreak, and daily tested releases.",
        "publisher": { "@id": "https://iceymods.org/#organization" },
        "datePublished": "2026-01-15T08:00:00+00:00",
        "dateModified": "2026-11-23T12:00:00+00:00",
        "inLanguage": "en"
      },
      {
        "@type": "Organization",
        "@id": "https://iceymods.org/#organization",
        "name": "IceyMods",
        "url": "https://iceymods.org/",
        "logo": "https://iceymods.org/favicon.ico",
        "sameAs": [
          "https://twitter.com/iceymods",
          "https://www.youtube.com/@iceymods",
          "https://www.wikidata.org/wiki/Q11111"
        ],
        "contactPoint": {
          "@type": "ContactPoint",
          "email": "support@iceymods.org",
          "contactType": "customer support"
        }
      },
      {
        "@type": "FAQPage",
        "@id": "https://iceymods.org/#faq",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "What is IceyMods?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "IceyMods is a premier verified mobile application and game repository offering safe, tested mod packages for Android and iOS devices."
            }
          },
          {
            "@type": "Question",
            "name": "Are packages safe to install?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes, every file undergoes automated malware scans across 50+ definitions and isolated sandbox verification before publication."
            }
          },
          {
            "@type": "Question",
            "name": "Do I need to root or jailbreak my device?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "No, all applications distributed on our repository are engineered to operate without device rooting, jailbreak, or system file modifications."
            }
          },
          {
            "@type": "Question",
            "name": "Is the catalog free to access?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes, our repository provides 100% free access to all catalog listings without paid subscription barriers."
            }
          }
        ]
      }
    ]
  }
  </script>
"""

matches = re.findall('iceymods', text, re.IGNORECASE)
print('Count in head/schema:', len(matches))
