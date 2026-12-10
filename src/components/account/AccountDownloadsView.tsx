"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Download, FileText } from "lucide-react";
import { accountTradeResources } from "@/data/account";
import type { AccountDownload } from "./types";

interface AccountDownloadsViewProps {
  downloads: AccountDownload[];
}

export function AccountDownloadsView({ downloads }: AccountDownloadsViewProps) {
  return (
    <div className="space-y-6">
      {/* WooCommerce Customer Digital Downloads */}
      <div className="rounded-[4px] border border-[#CCB499] bg-white overflow-hidden shadow-xs">
        <div className="border-b border-[#CCB499]/70 bg-[#FAF6F1] px-6 py-4">
          <h2 className="text-sm sm:text-base font-extrabold uppercase tracking-wider text-[#4A413C]">
            Purchased Downloads
          </h2>
          <p className="text-xs text-[#4A413C]/65 mt-0.5">
            Downloadable artwork files, templates, or digital items linked to your orders.
          </p>
        </div>

        {downloads.length === 0 ? (
          <div className="p-8 text-center space-y-3">
            <Download className="h-10 w-10 text-[#4A413C]/25 mx-auto" />
            <p className="text-xs sm:text-sm text-[#4A413C]/75">
              No digital downloads available for your account yet.
            </p>
            <Link
              href="/diaries"
              className="inline-block rounded-[2px] bg-[#191e38] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#111528] transition-colors"
            >
              Browse Products
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="border-b border-[#CCB499]/50 text-[11px] font-extrabold uppercase tracking-wider text-[#4A413C]/65">
                <tr>
                  <th className="px-6 py-3">Product</th>
                  <th className="px-6 py-3">Downloads Remaining</th>
                  <th className="px-6 py-3">Expires</th>
                  <th className="px-6 py-3 text-right">File</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#CCB499]/40">
                {downloads.map((dl) => (
                  <tr key={dl.download_id}>
                    <td className="px-6 py-3.5 font-bold text-[#191e38]">
                      {dl.product_name}
                    </td>
                    <td className="px-6 py-3.5 text-[#4A413C]/80">
                      {dl.downloads_remaining || "Unlimited"}
                    </td>
                    <td className="px-6 py-3.5 text-[#4A413C]/80">
                      {dl.access_expires || "Never"}
                    </td>
                    <td className="px-6 py-3.5 text-right">
                      <a
                        href={dl.download_url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-[2px] bg-[#191e38] px-4 py-2 text-[11px] font-bold uppercase tracking-wider text-white hover:bg-[#111528] transition-colors"
                      >
                        <Download className="h-3.5 w-3.5" />
                        {dl.download_name || "Download"}
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Trade Resources & Guides */}
      <div className="space-y-3">
        <h3 className="text-xs font-extrabold uppercase tracking-widest text-[#714236]">
          Trade Specifications &amp; Guides
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {accountTradeResources.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className="group rounded-[4px] border border-[#CCB499] bg-white p-5 hover:border-[#714236] hover:shadow-sm transition-all flex flex-col justify-between gap-4"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="rounded-[2px] bg-[#FAF6F1] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#714236]">
                    {item.category}
                  </span>
                  <FileText className="h-4 w-4 text-[#714236]" />
                </div>
                <h4 className="text-sm font-extrabold text-[#191e38]">
                  {item.title}
                </h4>
                <p className="text-xs text-[#4A413C]/75 leading-relaxed">
                  {item.description}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#714236] group-hover:translate-x-1 transition-transform">
                {item.ctaLabel}
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

export default AccountDownloadsView;
