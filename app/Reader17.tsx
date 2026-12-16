"use client";
import {usePathname} from "next/navigation";
import Script from "next/script";
export default function Reader17(){
 const path=(usePathname()||"").replace(/\/$/,"");
 return ["/services/borrower-document-support", "/services/loan-file-indexing", "/services/closing-preparation", "/services/borrower-follow-up", "/services/mortgage-inbox-coordination", "/services/post-closing-document-support", "/services/pipeline-records", "/services/condition-tracking-support"].includes(path)?<><link rel="stylesheet" href="/service-media/guide17.css"/><Script src="/service-media/reader17.js" strategy="afterInteractive" /></>:null;
}
