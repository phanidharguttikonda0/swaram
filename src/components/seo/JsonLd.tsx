import React from "react";

export function JsonLd() {
    const structuredData = {
        "@context": "https://schema.org",
        "@type": "EducationalOrganization",
        "name": "Swaram Academy",
        "url": "https://swaramacademy.in",
        "logo": "https://swaramacademy.in/logo.png",
        "description": "Premier coaching institute for JEE, NEET, and Board exams.",
        "address": {
            "@type": "PostalAddress",
            "streetAddress": "123 Education Lane, Knowledge City",
            "addressLocality": "Hyderabad",
            "addressRegion": "Telangana",
            "postalCode": "500081",
            "addressCountry": "IN"
        },
        "contactPoint": {
            "@type": "ContactPoint",
            "telephone": "+91-9876543210",
            "contactType": "customer service"
        },
        "sameAs": [
            "https://facebook.com/swaramacademy",
            "https://instagram.com/swaramacademy"
        ]
    };

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
    );
}
